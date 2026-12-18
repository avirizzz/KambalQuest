import { can } from "@/lib/auth/roles";
import { getSession } from "@/lib/auth/session";
import { alertJoin } from "@/lib/ops/store";

const errors = { missing: 404, full: 409, hidden: 403 } as const;

export async function PATCH(req: Request, ctx: RouteContext<"/api/alerts/[id]">) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  if (!can(user.role, "activity:join")) return new Response("Your role cannot do this", { status: 403 });

  const { action } = await req.json().catch(() => ({}));
  if (action !== "join" && action !== "leave") return new Response("Unknown action", { status: 400 });

  const res = alertJoin((await ctx.params).id, user, action === "join");
  return typeof res === "string" ? new Response(res, { status: errors[res] }) : Response.json(res);
}
