import { cookies } from "next/headers";

import { connectDb } from "@/lib/db";
import { serializeUser } from "@/lib/serializers";
import { UserModel } from "@/models/schemas";
import type { UserDTO } from "@/types/domain";

export const SESSION_COOKIE = "debales_demo_user";

export async function listDemoUsers() {
  await connectDb();
  const users = await UserModel.find({}).sort({ name: 1 }).lean();
  return users.map(serializeUser);
}

export async function getUserById(userId: string) {
  await connectDb();
  const user = await UserModel.findById(userId).lean();
  return user ? serializeUser(user) : null;
}

export async function getCurrentUser(): Promise<UserDTO | null> {
  const cookieStore = await cookies();
  const cookieUserId = cookieStore.get(SESSION_COOKIE)?.value;

  await connectDb();
  const user = cookieUserId
    ? await UserModel.findById(cookieUserId).lean()
    : await UserModel.findOne({ email: "admin@acme.test" }).lean();

  return user ? serializeUser(user) : null;
}
