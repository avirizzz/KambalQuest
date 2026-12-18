import { can, type Perm } from "@/lib/auth/roles";
import { getSession } from "@/lib/auth/session";
import { accept, complete } from "@/lib/requests/store";

const actions = { accept: ["request:accept", accept], complete: ["request:complete", complete] } as const;
const errors = { missing: 404, taken: 409, forbidden: 403 } as const;

export async function PATCH(req: Request, ctx: RouteContext<"/api/requests/[id]">) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });

  const { action } = await req.json().catch(() => ({}));
  const entry = actions[action as keyof typeof actions];
  if (!entry) return new Response("Unknown action", { status: 400 });
  const [perm, run] = entry as readonly [Perm, typeof accept];
  if (!can(user.role, perm)) return new Response("Your role cannot do this", { status: 403 });

  const res = run((await ctx.params).id, user);
  return res.ok ? Response.json(res.item) : new Response(res.error, { status: errors[res.error] });
}
