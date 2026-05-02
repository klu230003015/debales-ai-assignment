process.env.MONGODB_URI ??= "mongodb://127.0.0.1:27017/debales_ai_assignment";

export {};

async function main() {
  const { connectDb } = await import("../src/lib/db");
  const { ConversationModel, DashboardConfigModel, ProductInstanceModel, ProjectModel, UserModel } =
    await import("../src/models/schemas");

  await connectDb();

  await Promise.all([
    UserModel.deleteMany({}),
    ProjectModel.deleteMany({}),
    ProductInstanceModel.deleteMany({}),
    ConversationModel.deleteMany({}),
    DashboardConfigModel.deleteMany({}),
  ]);

  const projects = await ProjectModel.create([
    {
      name: "Acme Retail",
      slug: "acme-retail",
      description: "A retail tenant using the AI Sales Assistant for commerce and CRM workflows.",
    },
    {
      name: "Northstar CRM",
      slug: "northstar-crm",
      description: "A second tenant used to prove project-scoped access control.",
    },
  ]);

  const acmeProduct = await ProductInstanceModel.create({
    projectSlug: "acme-retail",
    namespace: "acme-retail-sales",
    name: "Acme Sales Copilot",
    productType: "AI Sales Assistant",
    integrations: { shopify: true, crm: true },
  });

  await ProductInstanceModel.create({
    projectSlug: "northstar-crm",
    namespace: "northstar-sales",
    name: "Northstar Sales Copilot",
    productType: "AI Sales Assistant",
    integrations: { shopify: false, crm: true },
  });

  await UserModel.create([
    {
      name: "Asha Admin",
      email: "admin@acme.test",
      memberships: [
        { projectSlug: "acme-retail", role: "admin" },
        { projectSlug: "northstar-crm", role: "member" },
      ],
    },
    {
      name: "Mihir Member",
      email: "member@acme.test",
      memberships: [{ projectSlug: "acme-retail", role: "member" }],
    },
  ]);

  await ConversationModel.create({
    projectSlug: "acme-retail",
    productInstanceId: acmeProduct._id,
    title: "Recover abandoned carts",
    messages: [
      {
        role: "assistant",
        content: "Hi, I can combine enabled Shopify and CRM context for this project.",
      },
      {
        role: "user",
        content: "Which customers should sales follow up with first?",
      },
      {
        role: "step",
        content: "Analyzing enabled integrations: Shopify, CRM.",
      },
      {
        role: "assistant",
        content:
          "Start with warm CRM leads who also viewed the Starter Kit. Then send cart recovery messages to high-value abandoned carts.",
        metadata: { provider: "seed" },
      },
    ],
  });

  await DashboardConfigModel.create({
    projectSlug: "acme-retail",
    title: "AI Sales Assistant Admin",
    updatedBy: "seed-script",
    sections: [
      {
        id: "overview",
        title: "Tenant overview",
        description: "These cards come from the dashboardconfigs MongoDB document.",
        order: 1,
        widgets: [
          {
            id: "active-conversations",
            type: "metric",
            title: "Active conversations",
            order: 1,
            enabled: true,
            data: { value: "24", caption: "Last 7 days" },
          },
          {
            id: "automation-saves",
            type: "metric",
            title: "Estimated time saved",
            order: 2,
            enabled: true,
            data: { value: "7.5h", caption: "From AI-assisted follow-ups" },
          },
          {
            id: "integration-status",
            type: "integration-status",
            title: "Integration toggles",
            order: 3,
            enabled: true,
            data: {
              integrations: [
                { name: "Shopify", enabled: true },
                { name: "CRM", enabled: true },
              ],
            },
          },
        ],
      },
      {
        id: "insights",
        title: "Operational insights",
        description: "Edit this section in MongoDB and refresh only the admin dashboard.",
        order: 2,
        widgets: [
          {
            id: "priority-actions",
            type: "list",
            title: "Priority actions",
            order: 1,
            enabled: true,
            data: {
              items: [
                "Recover abandoned carts above ₹2,000",
                "Call enterprise CRM leads within 24 hours",
                "Disable Shopify if storefront data should not be used",
              ],
            },
          },
          {
            id: "recent-activity",
            type: "recent-activity",
            title: "Recent activity",
            order: 2,
            enabled: true,
            data: { text: "Asha Admin updated dashboard ordering from MongoDB config." },
          },
        ],
      },
    ],
  });

  await DashboardConfigModel.create({
    projectSlug: "northstar-crm",
    title: "Northstar Admin",
    updatedBy: "seed-script",
    sections: [
      {
        id: "crm-only",
        title: "CRM-only setup",
        order: 1,
        widgets: [
          {
            id: "crm-status",
            type: "integration-status",
            title: "Integrations",
            order: 1,
            enabled: true,
            data: {
              integrations: [
                { name: "Shopify", enabled: false },
                { name: "CRM", enabled: true },
              ],
            },
          },
        ],
      },
    ],
  });

  console.log(`Seeded ${projects.length} projects, demo users, product instances, conversations, and dashboard configs.`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
