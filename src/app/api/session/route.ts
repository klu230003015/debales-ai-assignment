import { NextResponse } from "next/server";

import { handleRouteError, ok } from "@/lib/http";
import { sessionSchema } from "@/schemas/project";
import { getCurrentUser, getUserById, listDemoUsers, SESSION_COOKIE } from "@/services/sessionService";

export async function GET() {
  try {
    const [currentUser, users] = await Promise.all([getCurrentUser(), listDemoUsers()]);
    return ok({ currentUser, users });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = sessionSchema.parse(await request.json());
    const user = await getUserById(body.userId);
    if (!user) throw Object.assign(new Error("Demo user not found."), { status: 404 });

    const response = NextResponse.json({ currentUser: user });
    response.cookies.set(SESSION_COOKIE, user.id, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    return handleRouteError(error);
  }
}
