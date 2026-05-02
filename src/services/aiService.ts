import type { ChatMessageDTO, ProductInstanceDTO } from "@/types/domain";

import { getIntegrationInsights } from "./integrationService";

type GenerateAssistantReplyInput = {
  userMessage: string;
  history: ChatMessageDTO[];
  productInstance: ProductInstanceDTO;
};

function buildPrompt(input: GenerateAssistantReplyInput) {
  const integrationLines = getIntegrationInsights(input.productInstance)
    .map((integration) => `- ${integration.name}: ${integration.summary}`)
    .join("\n");

  const recentHistory = input.history
    .slice(-6)
    .map((message) => `${message.role}: ${message.content}`)
    .join("\n");

  return `
You are a multi-tenant AI Sales Assistant for the project namespace ${input.productInstance.namespace}.

Use only the enabled integration summaries below. If an integration is disabled, say it is unavailable instead of inventing data.

Integration context:
${integrationLines}

Recent conversation:
${recentHistory}

User message:
${input.userMessage}

Return a concise, useful assistant response with 2-3 concrete next actions.
`.trim();
}

function fallbackReply(input: GenerateAssistantReplyInput) {
  const insights = getIntegrationInsights(input.productInstance);
  const enabled = insights.filter((integration) => integration.enabled);
  const disabled = insights.filter((integration) => !integration.enabled);

  return [
    `I checked the enabled tools for ${input.productInstance.name}.`,
    ...enabled.map((integration) => integration.summary),
    disabled.length
      ? `Unavailable right now: ${disabled.map((integration) => integration.name).join(", ")}.`
      : "All configured integrations are enabled.",
    "Recommended next actions: prioritize warm CRM leads, recover abandoned carts, and ask an admin to enable any missing integration before deeper analysis.",
  ].join("\n\n");
}

export async function generateAssistantReply(input: GenerateAssistantReplyInput) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      content: fallbackReply(input),
      provider: "fallback",
    };
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: buildPrompt(input) }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 400 },
        }),
      },
    );

    if (!response.ok) {
      return {
        content: `${fallbackReply(input)}\n\nAI provider note: Gemini returned ${response.status}, so fallback mode was used.`,
        provider: "fallback-after-provider-error",
      };
    }

    const data = await response.json();
    const content =
      data?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text).join("\n")?.trim() ||
      fallbackReply(input);

    return { content, provider: "gemini" };
  } catch {
    return {
      content: `${fallbackReply(input)}\n\nAI provider note: request failed, so fallback mode was used.`,
      provider: "fallback-after-network-error",
    };
  }
}
