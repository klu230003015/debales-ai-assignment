# Debales AI Full Stack Internship Assignment

Multi-tenant AI Assistant built with Next.js App Router, React, TypeScript, Tailwind CSS, MongoDB, Mongoose, Zod, and TanStack Query.

## What This Implements

- Multi-tenant model: projects, product instances, users, conversations, messages
- Server-side authorization: project access and admin-only dashboard access
- Layered API: Access -> Services -> Routes -> Hooks -> UI
- Zod validation on route params and request bodies
- Controlled AI flow in the service layer
- Shopify-style and CRM-style integration simulation with per-product toggles
- Config-driven admin dashboard loaded from MongoDB
- Demo login-as flow for admin/member users
- Loading, error, and empty states
- Unit test for pure access rules

## Run in WebStorm

1. Open this folder in WebStorm:

```bash
C:\Users\sreek\Desktop\codex_test\debales-ai-assignment
```

2. Install dependencies:

```bash
npm install
```

3. Copy env file:

```bash
copy .env.example .env.local
```

4. Start MongoDB.

MongoDB Compass is useful for viewing and editing documents, but Compass does not start the database server by itself. Use one of these options:

Option A: MongoDB Community Server installed locally

```bash
mongodb://127.0.0.1:27017
```

Open Compass, connect to `mongodb://127.0.0.1:27017`, then run the seed command below.

Option B: MongoDB Atlas

Copy your Atlas connection string from Compass or Atlas and place it in `.env.local`:

```bash
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster-url>/debales_ai_assignment
```

Option C: Docker Desktop

```bash
docker compose up -d
```

If Docker Desktop is not running, this command will fail. In that case use Option A or Option B.

For local MongoDB, keep:

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/debales_ai_assignment
```

5. Seed the database after MongoDB is running:

```bash
npm run seed
```

6. Run the Next.js app:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Env Vars

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/debales_ai_assignment
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1
GEMINI_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

`OPENAI_API_KEY` and `GEMINI_API_KEY` are optional. The app tries OpenAI first, then Gemini, then a controlled fallback response so the assignment still runs locally.

## Demo Users

The seed creates:

- `Asha Admin` / `admin@acme.test`
  - Admin on `acme-retail`
  - Member on `northstar-crm`
- `Mihir Member` / `member@acme.test`
  - Member on `acme-retail`

Use the top-right `Login as` dropdown to switch users. The server still enforces permissions.

## Routes to Try

- Home: `http://localhost:3000`
- Acme chat: `http://localhost:3000/projects/acme-retail/assistant`
- Acme admin dashboard: `http://localhost:3000/projects/acme-retail/admin`
- Northstar chat: `http://localhost:3000/projects/northstar-crm/assistant`
- Northstar admin as admin user: blocked because the demo admin is only a member there

## Admin Dashboard Config

The admin dashboard is driven by this MongoDB collection:

```bash
dashboardconfigs
```

Document filter:

```js
{ projectSlug: "acme-retail" }
```

Important fields:

```js
{
  title: "AI Sales Assistant Admin",
  sections: [
    {
      id: "overview",
      title: "Tenant overview",
      order: 1,
      widgets: [
        {
          id: "active-conversations",
          type: "metric",
          title: "Active conversations",
          order: 1,
          enabled: true,
          data: { value: "24", caption: "Last 7 days" }
        }
      ]
    }
  ]
}
```

To prove config-driven UI:

1. Open `http://localhost:3000/projects/acme-retail/admin`
2. In MongoDB Compass, open database `debales_ai_assignment`
3. Open collection `dashboardconfigs`
4. Find `{ projectSlug: "acme-retail" }`
5. Change a widget title, value, `order`, or `enabled`
6. Refresh only the admin dashboard page
7. The admin dashboard changes without changing code

The app also includes a `Rename in MongoDB` button on the admin dashboard. It updates the same config document through the admin-only API route.

## Architecture

Access rules:

- `src/access/projectAccess.ts`
- Pure functions decide project access and admin access

Services:

- `src/services/projectService.ts`
- `src/services/conversationService.ts`
- `src/services/dashboardService.ts`
- `src/services/aiService.ts`
- `src/services/integrationService.ts`

Routes:

- `src/app/api/**/route.ts`
- Routes validate with Zod and call services

Hooks:

- `src/hooks/useProjects.ts`
- `src/hooks/useConversations.ts`
- `src/hooks/useDashboard.ts`
- `src/hooks/useSession.ts`

UI:

- `src/components/chat/ChatWorkspace.tsx`
- `src/components/dashboard/AdminDashboard.tsx`
- `src/components/app-shell/*`

## What Is Mocked

- Authentication is a demo cookie-based login-as flow.
- Shopify and CRM integrations are simulated, but their toggles are stored on product instances in MongoDB.
- AI uses OpenAI if `OPENAI_API_KEY` is present. If not, it tries Gemini. If neither key is present, the service returns a deterministic fallback response.

## Checks

```bash
npm run lint
npm run test
npm run build
```

## Short Walkthrough Script

Use this when explaining to Debales AI:

"I built a multi-tenant AI Sales Assistant using Next.js App Router, TypeScript, MongoDB, Mongoose, Zod, and TanStack Query. The tenant boundary is the project slug. Users have memberships on projects with either admin or member role. Conversations and messages are scoped to both project and product instance.

The backend follows the required layers: access rules are pure functions, services contain business logic and database access, route handlers stay thin, hooks use TanStack Query for server state, and UI components only call hooks. Server routes validate params and request bodies with Zod.

The chat flow is controlled in the service layer. When a user sends a message, the service stores the user message, adds a step message showing which integrations are enabled, checks Shopify-style and CRM-style mock data based on MongoDB toggles, then calls Gemini if an API key is configured. If not, it uses a safe fallback response.

The admin dashboard is the config-driven part. It reads a `dashboardconfigs` document from MongoDB by `projectSlug`. The sections, widget types, labels, order, enabled state, and metric/list data all come from MongoDB. If I edit that document in MongoDB Compass and refresh the admin dashboard, the UI changes without a code change. The chat area is intentionally normal React routing because the assignment says config-driven rendering is required only for the admin dashboard."
