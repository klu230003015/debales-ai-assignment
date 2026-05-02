import type {
  ChatMessageDTO,
  ConversationDTO,
  DashboardConfig,
  DashboardSection,
  DashboardWidget,
  ProductInstanceDTO,
  ProjectDTO,
  UserDTO,
} from "@/types/domain";

const idOf = (value: unknown) => String(value);

type UserSource = {
  _id: unknown;
  name: string;
  email: string;
  memberships?: UserDTO["memberships"];
};

type ProjectSource = {
  _id: unknown;
  name: string;
  slug: string;
  description: string;
};

type ProductInstanceSource = {
  _id: unknown;
  projectSlug: string;
  namespace: string;
  name: string;
  productType: string;
  integrations?: {
    shopify?: boolean;
    crm?: boolean;
  };
};

type MessageSource = {
  _id: unknown;
  role: ChatMessageDTO["role"];
  content: string;
  createdAt: Date | string;
  metadata?: Record<string, unknown>;
};

type ConversationSource = {
  _id: unknown;
  projectSlug: string;
  productInstanceId: unknown;
  title: string;
  createdAt: Date | string;
  updatedAt: Date | string;
  messages?: MessageSource[];
};

type DashboardWidgetSource = Omit<DashboardWidget, "data"> & {
  data?: Record<string, unknown>;
};

type DashboardSectionSource = Omit<DashboardSection, "widgets"> & {
  widgets?: DashboardWidgetSource[];
};

type DashboardConfigSource = {
  projectSlug: string;
  title: string;
  updatedBy: string;
  sections?: DashboardSectionSource[];
};

export function serializeUser(doc: UserSource): UserDTO {
  return {
    id: idOf(doc._id),
    name: doc.name,
    email: doc.email,
    memberships: doc.memberships ?? [],
  };
}

export function serializeProject(doc: ProjectSource): ProjectDTO {
  return {
    id: idOf(doc._id),
    name: doc.name,
    slug: doc.slug,
    description: doc.description,
  };
}

export function serializeProductInstance(doc: ProductInstanceSource): ProductInstanceDTO {
  return {
    id: idOf(doc._id),
    projectSlug: doc.projectSlug,
    namespace: doc.namespace,
    name: doc.name,
    productType: doc.productType,
    integrations: {
      shopify: Boolean(doc.integrations?.shopify),
      crm: Boolean(doc.integrations?.crm),
    },
  };
}

export function serializeMessage(doc: MessageSource): ChatMessageDTO {
  return {
    id: idOf(doc._id),
    role: doc.role,
    content: doc.content,
    createdAt: new Date(doc.createdAt).toISOString(),
    metadata: doc.metadata ?? {},
  };
}

export function serializeConversation(doc: ConversationSource): ConversationDTO {
  return {
    id: idOf(doc._id),
    projectSlug: doc.projectSlug,
    productInstanceId: idOf(doc.productInstanceId),
    title: doc.title,
    createdAt: new Date(doc.createdAt).toISOString(),
    updatedAt: new Date(doc.updatedAt).toISOString(),
    messages: (doc.messages ?? []).map(serializeMessage),
  };
}

export function serializeDashboardConfig(doc: DashboardConfigSource): DashboardConfig {
  return {
    projectSlug: doc.projectSlug,
    title: doc.title,
    updatedBy: doc.updatedBy,
    sections: (doc.sections ?? []).map((section) => ({
      id: section.id,
      title: section.title,
      description: section.description,
      order: section.order,
      widgets: (section.widgets ?? []).map((widget) => ({
        id: widget.id,
        type: widget.type,
        title: widget.title,
        order: widget.order,
        enabled: widget.enabled,
        data: widget.data ?? {},
      })),
    })),
  };
}
