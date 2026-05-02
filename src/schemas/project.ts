import { z } from "zod";

export const projectSlugSchema = z.object({
  projectSlug: z.string().min(2).max(60).regex(/^[a-z0-9-]+$/),
});

export const conversationParamsSchema = projectSlugSchema.extend({
  conversationId: z.string().min(12),
});

export const createConversationSchema = z.object({
  title: z.string().min(1).max(80).optional(),
});

export const sendMessageSchema = z.object({
  content: z.string().min(1).max(2000),
});

export const updateDashboardConfigSchema = z.object({
  title: z.string().min(1).max(120).optional(),
  sections: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        description: z.string().optional(),
        order: z.number(),
        widgets: z.array(
          z.object({
            id: z.string().min(1),
            type: z.enum(["metric", "list", "integration-status", "recent-activity"]),
            title: z.string().min(1),
            order: z.number(),
            enabled: z.boolean(),
            data: z.record(z.string(), z.unknown()),
          }),
        ),
      }),
    )
    .optional(),
});

export const sessionSchema = z.object({
  userId: z.string().min(12),
});
