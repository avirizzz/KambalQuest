import { can, type Perm } from "@/lib/auth/roles";
import { getSession } from "@/lib/auth/session";
import type { SessionUser } from "@/lib/auth/users";
import { accept, cancel, complete, reroute, toNgo, verify, type Result } from "@/lib/requests/store";

type Body = { to?: string; ngoId?: string };
type Run = (id: string, user: SessionUser, body: Body) => Result;

const actions: Record<string, readonly [Perm, Run]> = {
  accept: ["request:accept", (id, u) => accept(id, u)],
  complete: ["request:complete", (id, u) => complete(id, u)],
  verify: ["spot:verify", (id, u) => verify(id, u)],
  cancel: ["request:accept", (id, u) => cancel(id, u)],
  reroute: ["request:accept", (id, u, b) => reroute(id, u, String(b.to))],
  toNgo: ["request:complete", (id, u, b) => toNgo(id, u, String(b.ngoId))],
};
const errors = { missing: 404, taken: 409, forbidden: 403 } as const;

export async function PATCH(req: Request, ctx: RouteContext<"/api/requests/[id]">) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });

  const body = await req.json().catch(() => ({}));
  const entry = Object.hasOwn(actions, body.action) ? actions[body.action] : undefined;
  if (!entry) return new Response("Unknown action", { status: 400 });
  const [perm, run] = entry;
  if (!can(user.role, perm)) return new Response("Your role cannot do this", { status: 403 });

  const res = run((await ctx.params).id, user, body);
  return res.ok ? Response.json(res.item) : new Response(res.error, { status: errors[res.error] });
}
