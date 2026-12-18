import { can } from "@/lib/auth/roles";
import { getSession } from "@/lib/auth/session";
import { msgAdd, msgList } from "@/lib/ops/store";

export async function GET() {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  if (!can(user.role, "message:read")) return new Response("Your role cannot do this", { status: 403 });
  return Response.json(msgList());
}

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  if (!can(user.role, "message:send")) return new Response("Your role cannot do this", { status: 403 });

  const { text } = await req.json().catch(() => ({}));
  const clean = String(text ?? "").trim().slice(0, 400);
  if (!clean) return new Response("Write a message", { status: 400 });
  return Response.json(msgAdd(clean, user), { status: 201 });
}
