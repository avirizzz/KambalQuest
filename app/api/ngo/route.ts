import { can } from "@/lib/auth/roles";
import { getSession } from "@/lib/auth/session";
import { users } from "@/lib/auth/users";
import { ngos } from "@/lib/ops/ngos";
import { membersOf, ngoOf, setNgo } from "@/lib/ops/store";

export async function GET() {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });

  const mine = ngoOf(user.id) ?? null;
  const members =
    user.role === "coordinator" && mine
      ? membersOf(mine).map((id) => ({ id, name: users.find((u) => u.id === id)?.name ?? id }))
      : undefined;
  return Response.json({ ngos, mine, members });
}

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  if (!can(user.role, "ngo:join")) return new Response("Your role cannot do this", { status: 403 });

  const { ngoId } = await req.json().catch(() => ({}));
  if (setNgo(user.id, typeof ngoId === "string" ? ngoId : null) === false) return new Response("Unknown NGO", { status: 400 });
  return Response.json({ mine: typeof ngoId === "string" ? ngoId : null });
}
