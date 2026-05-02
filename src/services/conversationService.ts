import { Types } from "mongoose";

import { assertProjectAccess } from "@/access/projectAccess";
import { connectDb } from "@/lib/db";
import { serializeConversation, serializeProductInstance } from "@/lib/serializers";
import { ConversationModel, ProductInstanceModel } from "@/models/schemas";
import type { UserDTO } from "@/types/domain";

import { generateAssistantReply } from "./aiService";
import { getIntegrationInsights } from "./integrationService";

export async function listConversations(user: UserDTO | null, projectSlug: string) {
  assertProjectAccess(user, projectSlug);
  await connectDb();

  const conversations = await ConversationModel.find({ projectSlug }).sort({ updatedAt: -1 }).lean();
  return conversations.map(serializeConversation);
}

export async function createConversation(user: UserDTO | null, projectSlug: string, title = "New sales chat") {
  assertProjectAccess(user, projectSlug);
  await connectDb();

  const productInstance = await ProductInstanceModel.findOne({ projectSlug }).lean();
  if (!productInstance) throw Object.assign(new Error("Product instance not found."), { status: 404 });

  const conversation = await ConversationModel.create({
    projectSlug,
    productInstanceId: productInstance._id,
    title,
    messages: [
      {
        role: "assistant",
        content: "Hi, I am ready to help with sales, CRM, and storefront questions for this project.",
        metadata: { system: true },
      },
    ],
  });

  return serializeConversation(conversation);
}

export async function getConversation(user: UserDTO | null, projectSlug: string, conversationId: string) {
  assertProjectAccess(user, projectSlug);
  await connectDb();

  if (!Types.ObjectId.isValid(conversationId)) {
    throw Object.assign(new Error("Invalid conversation id."), { status: 400 });
  }

  const conversation = await ConversationModel.findOne({ _id: conversationId, projectSlug }).lean();
  if (!conversation) throw Object.assign(new Error("Conversation not found."), { status: 404 });
  return serializeConversation(conversation);
}

export async function sendConversationMessage(
  user: UserDTO | null,
  projectSlug: string,
  conversationId: string,
  content: string,
) {
  assertProjectAccess(user, projectSlug);
  await connectDb();

  if (!Types.ObjectId.isValid(conversationId)) {
    throw Object.assign(new Error("Invalid conversation id."), { status: 400 });
  }

  const conversation = await ConversationModel.findOne({ _id: conversationId, projectSlug });
  if (!conversation) throw Object.assign(new Error("Conversation not found."), { status: 404 });

  const productInstance = await ProductInstanceModel.findById(conversation.productInstanceId).lean();
  if (!productInstance) throw Object.assign(new Error("Product instance not found."), { status: 404 });

  const serializedProduct = serializeProductInstance(productInstance);
  const integrationInsights = getIntegrationInsights(serializedProduct);

  conversation.messages.push({ role: "user", content, metadata: { userId: user?.id } });
  conversation.messages.push({
    role: "step",
    content: `Analyzing enabled integrations: ${integrationInsights
      .filter((integration) => integration.enabled)
      .map((integration) => integration.name)
      .join(", ") || "none"}.`,
    metadata: { integrations: integrationInsights },
  });

  const assistantReply = await generateAssistantReply({
    userMessage: content,
    history: serializeConversation(conversation).messages,
    productInstance: serializedProduct,
  });

  conversation.messages.push({
    role: "assistant",
    content: assistantReply.content,
    metadata: { provider: assistantReply.provider },
  });

  if (conversation.title === "New sales chat") {
    conversation.title = content.slice(0, 58);
  }

  await conversation.save();
  return serializeConversation(conversation);
}
