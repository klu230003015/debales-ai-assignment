import mongoose, { Schema } from "mongoose";

const MembershipSchema = new Schema(
  {
    projectSlug: { type: String, required: true },
    role: { type: String, enum: ["admin", "member"], required: true },
  },
  { _id: false },
);

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    memberships: { type: [MembershipSchema], default: [] },
  },
  { timestamps: true },
);

const ProjectSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
  },
  { timestamps: true },
);

const ProductInstanceSchema = new Schema(
  {
    projectSlug: { type: String, required: true, index: true },
    namespace: { type: String, required: true },
    name: { type: String, required: true },
    productType: { type: String, required: true },
    integrations: {
      shopify: { type: Boolean, default: true },
      crm: { type: Boolean, default: true },
    },
  },
  { timestamps: true },
);

const MessageSchema = new Schema(
  {
    role: { type: String, enum: ["user", "assistant", "step"], required: true },
    content: { type: String, required: true },
    metadata: { type: Schema.Types.Mixed, default: {} },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true },
);

const ConversationSchema = new Schema(
  {
    projectSlug: { type: String, required: true, index: true },
    productInstanceId: { type: Schema.Types.ObjectId, required: true, index: true },
    title: { type: String, required: true },
    messages: { type: [MessageSchema], default: [] },
  },
  { timestamps: true },
);

const DashboardWidgetSchema = new Schema(
  {
    id: { type: String, required: true },
    type: {
      type: String,
      enum: ["metric", "list", "integration-status", "recent-activity"],
      required: true,
    },
    title: { type: String, required: true },
    order: { type: Number, required: true },
    enabled: { type: Boolean, default: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { _id: false },
);

const DashboardSectionSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
    order: { type: Number, required: true },
    widgets: { type: [DashboardWidgetSchema], default: [] },
  },
  { _id: false },
);

const DashboardConfigSchema = new Schema(
  {
    projectSlug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    updatedBy: { type: String, required: true },
    sections: { type: [DashboardSectionSchema], default: [] },
  },
  { timestamps: true },
);

export const UserModel = mongoose.models.User || mongoose.model("User", UserSchema);
export const ProjectModel = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
export const ProductInstanceModel =
  mongoose.models.ProductInstance || mongoose.model("ProductInstance", ProductInstanceSchema);
export const ConversationModel =
  mongoose.models.Conversation || mongoose.model("Conversation", ConversationSchema);
export const DashboardConfigModel =
  mongoose.models.DashboardConfig || mongoose.model("DashboardConfig", DashboardConfigSchema);
