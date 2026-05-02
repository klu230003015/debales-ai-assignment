from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    KeepTogether,
    ListFlowable,
    ListItem,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


OUTPUT = "Debales_AI_Assignment_Explanation_Guide.pdf"


def p(text, style):
    return Paragraph(text, style)


def bullets(items, style):
    return ListFlowable(
        [ListItem(Paragraph(item, style), leftIndent=12) for item in items],
        bulletType="bullet",
        leftIndent=18,
        bulletFontSize=8,
    )


def numbered(items, style):
    return ListFlowable(
        [ListItem(Paragraph(item, style), leftIndent=12) for item in items],
        bulletType="1",
        leftIndent=18,
        bulletFontSize=9,
    )


def add_section(story, title, body=None):
    story.append(Paragraph(title, styles["SectionTitle"]))
    if body:
        story.append(Paragraph(body, styles["Body"]))
    story.append(Spacer(1, 8))


styles = getSampleStyleSheet()
styles.add(
    ParagraphStyle(
        name="CoverTitle",
        parent=styles["Title"],
        fontName="Helvetica-Bold",
        fontSize=24,
        leading=30,
        textColor=colors.HexColor("#0f172a"),
        spaceAfter=14,
    )
)
styles.add(
    ParagraphStyle(
        name="Subtitle",
        parent=styles["BodyText"],
        fontName="Helvetica",
        fontSize=11,
        leading=16,
        textColor=colors.HexColor("#475569"),
        spaceAfter=16,
    )
)
styles.add(
    ParagraphStyle(
        name="SectionTitle",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=15,
        leading=19,
        textColor=colors.HexColor("#0f172a"),
        spaceBefore=8,
        spaceAfter=6,
    )
)
styles.add(
    ParagraphStyle(
        name="Body",
        parent=styles["BodyText"],
        fontName="Helvetica",
        fontSize=9.4,
        leading=13.5,
        textColor=colors.HexColor("#1f2937"),
        spaceAfter=6,
    )
)
styles.add(
    ParagraphStyle(
        name="Small",
        parent=styles["BodyText"],
        fontName="Helvetica",
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#334155"),
    )
)
styles.add(
    ParagraphStyle(
        name="CodeBlock",
        parent=styles["BodyText"],
        fontName="Courier",
        fontSize=8.2,
        leading=11,
        textColor=colors.HexColor("#111827"),
        backColor=colors.HexColor("#f1f5f9"),
        borderColor=colors.HexColor("#cbd5e1"),
        borderWidth=0.4,
        borderPadding=6,
        spaceAfter=8,
    )
)
styles.add(
    ParagraphStyle(
        name="Callout",
        parent=styles["BodyText"],
        fontName="Helvetica-Bold",
        fontSize=9.2,
        leading=13,
        textColor=colors.HexColor("#064e3b"),
        backColor=colors.HexColor("#ecfdf5"),
        borderColor=colors.HexColor("#a7f3d0"),
        borderWidth=0.6,
        borderPadding=7,
        spaceAfter=10,
    )
)


doc = SimpleDocTemplate(
    OUTPUT,
    pagesize=A4,
    rightMargin=0.58 * inch,
    leftMargin=0.58 * inch,
    topMargin=0.55 * inch,
    bottomMargin=0.55 * inch,
)

story = []

story.append(Paragraph("Debales AI Assignment Explanation Guide", styles["CoverTitle"]))
story.append(
    Paragraph(
        "Use this document while recording your Loom walkthrough or explaining the project in an interview. "
        "It is written to match the assignment requirements: multi-tenant model, access control, layered API, "
        "controlled AI flow, integration toggles, and MongoDB-driven admin dashboard.",
        styles["Subtitle"],
    )
)

meta_table = Table(
    [
        ["Project", "Multi-tenant AI Assistant with admin dashboard"],
        ["Local folder", "C:\\Users\\sreek\\Desktop\\codex_test\\debales-ai-assignment"],
        ["GitHub", "https://github.com/klu230003015/debales-ai-assignment"],
        ["Main stack", "Next.js App Router, React, TypeScript, Tailwind, MongoDB, Mongoose, Zod, TanStack Query"],
    ],
    colWidths=[1.25 * inch, 5.0 * inch],
)
meta_table.setStyle(
    TableStyle(
        [
            ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#e2e8f0")),
            ("TEXTCOLOR", (0, 0), (-1, -1), colors.HexColor("#0f172a")),
            ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
            ("FONTNAME", (1, 0), (1, -1), "Helvetica"),
            ("FONTSIZE", (0, 0), (-1, -1), 8.5),
            ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#cbd5e1")),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("LEFTPADDING", (0, 0), (-1, -1), 7),
            ("RIGHTPADDING", (0, 0), (-1, -1), 7),
            ("TOPPADDING", (0, 0), (-1, -1), 7),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
        ]
    )
)
story.append(meta_table)
story.append(Spacer(1, 12))
story.append(Paragraph("Selection Strategy", styles["SectionTitle"]))
story.append(
    Paragraph(
        "Do not explain this like a simple chat app. Explain it like a product-style full-stack system. "
        "Keep repeating these keywords naturally: tenant boundary, server-side authorization, service layer, "
        "Zod validation, controlled AI flow, integration toggles, and MongoDB-driven dashboard config.",
        styles["Callout"],
    )
)

add_section(story, "1. Setup Steps To Show First")
story.append(
    numbered(
        [
            "Open the project in WebStorm.",
            "Show the README and point out the env vars, seed command, architecture, and dashboard config collection.",
            "Start MongoDB server or connect with a MongoDB Atlas URI.",
            "Run npm run seed to create demo projects, users, product instances, conversations, and dashboard config.",
            "Run npm run dev and open http://localhost:3000.",
        ],
        styles["Body"],
    )
)
story.append(Paragraph("Commands:", styles["Body"]))
story.append(
    Paragraph(
        "npm install<br/>"
        "copy .env.example .env.local<br/>"
        "npm run seed<br/>"
        "npm run dev",
        styles["CodeBlock"],
    )
)

add_section(story, "2. Demo Flow For The Video")
story.append(
    numbered(
        [
            "Open the home page and show the seeded projects. Explain that projects are the tenant boundary.",
            "Use the login-as dropdown. Switch between admin and member to show role-based behavior.",
            "Open Acme Retail assistant. Show the conversation sidebar, new chat, and message area.",
            "Create a new chat and send a sales-related question.",
            "Point out the step message that says which integrations are being analyzed.",
            "Explain that Shopify and CRM integration toggles come from MongoDB product instance config.",
            "Open the admin dashboard as Asha Admin.",
            "Open MongoDB Compass, edit the dashboardconfigs document, refresh the admin dashboard, and show the UI changed without a code change.",
            "Switch to a member user and try admin dashboard access. Explain that the server blocks non-admin users.",
        ],
        styles["Body"],
    )
)

story.append(PageBreak())

add_section(story, "3. Exact 60-Second Introduction Script")
story.append(
    Paragraph(
        '"I built a multi-tenant AI Sales Assistant using Next.js App Router, TypeScript, MongoDB, Mongoose, Zod, Tailwind, and TanStack Query. '
        "The main idea is that each project is treated as a tenant boundary. Users are linked to projects through memberships, and each membership has a role like admin or member. "
        "Conversations and messages are scoped to the project and product instance, so data from one tenant is not mixed with another. "
        "The app has a product chat area and an admin dashboard. The admin dashboard is the config-driven part: its sections, labels, widget order, enabled state, and data are loaded from MongoDB.\"",
        styles["Body"],
    )
)

add_section(story, "4. Architecture Explanation")
architecture_table = Table(
    [
        ["Layer", "Where it lives", "What to say"],
        ["Access", "src/access/projectAccess.ts", "Pure rules decide project access and admin-only dashboard access."],
        ["Services", "src/services/*", "Business logic, database access, AI flow, and integration simulation live here."],
        ["Routes", "src/app/api/**/route.ts", "Route handlers are thin: validate input, get user, call service, return JSON."],
        ["Hooks", "src/hooks/*", "TanStack Query manages server state, loading, error, and cache invalidation."],
        ["UI", "src/components/*", "React components render chat, project shell, and config-driven dashboard widgets."],
    ],
    colWidths=[0.9 * inch, 1.65 * inch, 3.7 * inch],
)
architecture_table.setStyle(
    TableStyle(
        [
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0f172a")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTNAME", (0, 1), (-1, -1), "Helvetica"),
            ("FONTSIZE", (0, 0), (-1, -1), 8.2),
            ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#cbd5e1")),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("LEFTPADDING", (0, 0), (-1, -1), 6),
            ("RIGHTPADDING", (0, 0), (-1, -1), 6),
            ("TOPPADDING", (0, 0), (-1, -1), 7),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
        ]
    )
)
story.append(architecture_table)
story.append(Spacer(1, 10))

add_section(story, "5. How To Explain Multi-Tenancy")
story.append(
    bullets(
        [
            "The project slug is the tenant boundary, for example acme-retail.",
            "Users have project memberships with roles: admin or member.",
            "Product instances belong to a project and store integration toggles.",
            "Conversations and messages include projectSlug and productInstanceId.",
            "Server services check access before returning project, conversation, or dashboard data.",
        ],
        styles["Body"],
    )
)

add_section(story, "6. How To Explain Authorization")
story.append(
    Paragraph(
        "Say: \"Authorization is not only hidden in the UI. It is enforced on the server. "
        "Before project data, conversation data, or dashboard config is returned, the service checks the current user's membership. "
        "Members can use the chat area, but only admins can load or update the admin dashboard.\"",
        styles["Body"],
    )
)

add_section(story, "7. How To Explain The AI Flow")
story.append(
    numbered(
        [
            "User sends a message from the chat UI.",
            "The route validates the body with Zod.",
            "The conversation service checks project access.",
            "The service stores the user message.",
            "The service adds a step message showing enabled integrations.",
            "The service reads Shopify-style and CRM-style simulated data based on product toggles.",
            "The AI service calls Gemini if GEMINI_API_KEY is present.",
            "If Gemini is not configured or fails, the fallback response keeps the demo stable.",
            "The assistant response is saved back to MongoDB.",
        ],
        styles["Body"],
    )
)

story.append(PageBreak())

add_section(story, "8. MongoDB Compass Proof Steps")
story.append(
    Paragraph(
        "This is the most important demo because the assignment specifically asks for proof that the admin dashboard changes from MongoDB config.",
        styles["Callout"],
    )
)
story.append(
    numbered(
        [
            "Open MongoDB Compass.",
            "Connect to mongodb://127.0.0.1:27017 or your Atlas URI.",
            "Open database debales_ai_assignment.",
            "Open collection dashboardconfigs.",
            "Find the document where projectSlug is acme-retail.",
            "Change title, a widget title, data.value, order, or enabled.",
            "Save the document.",
            "Refresh /projects/acme-retail/admin.",
            "Say: This page changed without any code change because the dashboard is rendered from MongoDB config.",
        ],
        styles["Body"],
    )
)
story.append(Paragraph("Example MongoDB field to edit:", styles["Body"]))
story.append(
    Paragraph(
        'projectSlug: "acme-retail"<br/>'
        'title: "AI Sales Assistant Admin - Edited in Compass"<br/>'
        'sections[0].widgets[0].data.value: "31"<br/>'
        'sections[0].widgets[1].enabled: false',
        styles["CodeBlock"],
    )
)

add_section(story, "9. What To Say For Each Requirement")
req_table = Table(
    [
        ["Requirement", "Your explanation"],
        ["Next.js App Router", "Pages and API route handlers are under src/app."],
        ["Dynamic routes", "Project and conversation pages use /projects/[projectSlug]/assistant/[conversationId]."],
        ["TanStack Query", "All client server-state is loaded through hooks, not direct DB calls."],
        ["Zod", "Route params and request bodies are validated before services run."],
        ["MongoDB + Mongoose", "Models are in src/models/schemas.ts and seeded by scripts/seed.ts."],
        ["Layered API", "Access -> Services -> Routes -> Hooks -> UI is followed across the app."],
        ["Controlled AI", "Only the service layer decides when Gemini or fallback AI is called."],
        ["Integration toggles", "Shopify and CRM toggles live on product instances in MongoDB."],
        ["Config dashboard", "dashboardconfigs drives admin sections, widgets, labels, order, and data."],
    ],
    colWidths=[1.65 * inch, 4.6 * inch],
)
req_table.setStyle(
    TableStyle(
        [
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0f172a")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 8.1),
            ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#cbd5e1")),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("LEFTPADDING", (0, 0), (-1, -1), 6),
            ("RIGHTPADDING", (0, 0), (-1, -1), 6),
            ("TOPPADDING", (0, 0), (-1, -1), 6),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ]
    )
)
story.append(req_table)

story.append(PageBreak())

add_section(story, "10. Likely Questions And Strong Answers")
qa_items = [
    (
        "Why did you use a demo login instead of full authentication?",
        "The assignment allowed seed users or a login-as stub. I used a cookie-based demo login so reviewers can quickly switch roles while the server still enforces authorization.",
    ),
    (
        "What is config-driven here?",
        "Only the project admin dashboard is config-driven, as required. The dashboard layout, sections, widget list, order, labels, enabled state, and data come from the dashboardconfigs collection.",
    ),
    (
        "How do you prevent one tenant from seeing another tenant's data?",
        "Every service receives projectSlug and checks the current user's membership before fetching data. Conversations are also queried by both _id and projectSlug.",
    ),
    (
        "Where is AI controlled?",
        "AI is controlled in src/services/aiService.ts and called by conversationService. The UI never calls AI directly.",
    ),
    (
        "What happens if the AI API fails?",
        "The service returns a deterministic fallback response with a provider note, so the app remains demoable and does not crash.",
    ),
]
for question, answer in qa_items:
    story.append(
        KeepTogether(
            [
                Paragraph(f"<b>Q: {question}</b>", styles["Body"]),
                Paragraph(f"A: {answer}", styles["Small"]),
                Spacer(1, 7),
            ]
        )
    )

add_section(story, "11. Final Submission Checklist")
story.append(
    bullets(
        [
            "GitHub repo link is public: https://github.com/klu230003015/debales-ai-assignment",
            "README includes setup, run, seed, env vars, architecture, and config-driven dashboard notes.",
            "Run npm run lint, npm run test, and npm run build before submitting.",
            "Record a 5-10 minute Loom showing chat, admin access, and MongoDB Compass config edit.",
            "Mention what is mocked: demo auth, simulated Shopify/CRM data, fallback AI without Gemini key.",
        ],
        styles["Body"],
    )
)

story.append(Spacer(1, 10))
story.append(
    Paragraph(
        "Closing line for video: \"This project focuses on correctness first: tenant-scoped data, server-side access checks, a clean layered API, controlled AI behavior, and a MongoDB-driven admin dashboard that can change without redeploying code.\"",
        styles["Callout"],
    )
)


def page_footer(canvas, document):
    canvas.saveState()
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(colors.HexColor("#64748b"))
    canvas.drawString(0.58 * inch, 0.32 * inch, "Debales AI Assignment Explanation Guide")
    canvas.drawRightString(A4[0] - 0.58 * inch, 0.32 * inch, f"Page {document.page}")
    canvas.restoreState()


doc.build(story, onFirstPage=page_footer, onLaterPages=page_footer)
print(OUTPUT)
