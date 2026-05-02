export type Role = "admin" | "member";

export type IntegrationKey = "shopify" | "crm";

export type MessageRole = "user" | "assistant" | "step";

export type DashboardWidgetType = "metric" | "list" | "integration-status" | "recent-activity";

export type DashboardWidget = {
  id: string;
  type: DashboardWidgetType;
  title: string;
  order: number;
  enabled: boolean;
  data: Record<string, unknown>;
};

export type DashboardSection = {
  id: string;
  title: string;
  description?: string;
  order: number;
  widgets: DashboardWidget[];
};

export type DashboardConfig = {
  projectSlug: string;
  title: string;
  updatedBy: string;
  sections: DashboardSection[];
};

export type UserDTO = {
  id: string;
  name: string;
  email: string;
  memberships: Array<{ projectSlug: string; role: Role }>;
};

export type ProjectDTO = {
  id: string;
  name: string;
  slug: string;
  description: string;
};

export type ProductInstanceDTO = {
  id: string;
  projectSlug: string;
  namespace: string;
  name: string;
  productType: string;
  integrations: Record<IntegrationKey, boolean>;
};

export type ConversationDTO = {
  id: string;
  projectSlug: string;
  productInstanceId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessageDTO[];
};

export type ChatMessageDTO = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
};
