import { areas, cities } from "@/lib/areas";
import { can } from "@/lib/auth/roles";
import { getSession } from "@/lib/auth/session";
import { alertAdd, alertsFor, ngoOf } from "@/lib/ops/store";

export async function GET() {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  if (!can(user.role, "alert:view")) return new Response("Your role cannot do this", { status: 403 });
  return Response.json(alertsFor(user));
}

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  if (!can(user.role, "alert:send")) return new Response("Your role cannot do this", { status: 403 });

  const b = await req.json().catch(() => ({}));
  const title = String(b.title ?? "").trim().slice(0, 80);
  const body = String(b.body ?? "").trim().slice(0, 300);
  const slots = Math.round(Number(b.slots)) || undefined;
  if (!title) return new Response("Add a title", { status: 400 });
  if (slots !== undefined && (slots < 1 || slots > 500)) return new Response("Volunteers needed: 1 to 500", { status: 400 });
  if (b.audience === "ngo" && !ngoOf(user.id)) return new Response("You do not run an NGO", { status: 400 });

  const city = cities.includes(b.city) ? b.city : "Delhi";
  const area = areas.find((a) => a.name === b.area && a.city === city)?.name;
  const made = alertAdd({
    title, body, city, area, slots,
    by: { id: user.id, name: user.name },
    ngoId: b.audience === "ngo" ? ngoOf(user.id) : undefined,
  });
  return Response.json(made, { status: 201 });
}
