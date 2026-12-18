import { can } from "@/lib/auth/roles";
import { getSession } from "@/lib/auth/session";
import { canSee } from "@/lib/requests/rules";
import { create, list } from "@/lib/requests/store";
import type { NewReq } from "@/lib/requests/types";

export async function GET() {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  return Response.json(list().filter((r) => canSee(user, r)));
}

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });

  const body: NewReq = await req.json().catch(() => ({}));
  const allowed =
    body.kind === "need" ? can(user.role, body.behalf ? "request:behalf" : "request:create")
    : body.kind === "spot" ? can(user.role, "spot:report")
    : body.kind === "donation" ? can(user.role, "donation:create")
    : null;
  if (allowed === null) return new Response("Unknown kind", { status: 400 });
  if (!allowed) return new Response("Your role cannot do this", { status: 403 });

  const made = create(body, user);
  return typeof made === "string" ? new Response(made, { status: 400 }) : Response.json(made, { status: 201 });
}
