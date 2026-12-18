import { can } from "@/lib/auth/roles";
import { getSession } from "@/lib/auth/session";
import { canSee } from "@/lib/requests/rules";
import { create, list } from "@/lib/requests/store";

const need = { blanket: "request:create", spot: "spot:report" } as const;

export async function GET() {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  return Response.json(list().filter((r) => canSee(user, r)));
}

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });

  const body = await req.json().catch(() => ({}));
  const perm = need[body.kind as keyof typeof need];
  if (!perm) return new Response("Unknown kind", { status: 400 });
  if (!can(user.role, perm)) return new Response("Your role cannot do this", { status: 403 });

  const item = create(body.kind, String(body.area), typeof body.note === "string" ? body.note : undefined, user);
  return item ? Response.json(item, { status: 201 }) : new Response("Unknown area", { status: 400 });
}
