import { can } from "@/lib/auth/roles";
import { getSession } from "@/lib/auth/session";
import { genders, itemNames, sizes } from "@/lib/catalog";
import { stockAdd, stockList } from "@/lib/ops/store";

export async function GET() {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  if (!can(user.role, "stock:manage")) return new Response("Your role cannot do this", { status: 403 });
  return Response.json(stockList());
}

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });
  if (!can(user.role, "stock:manage")) return new Response("Your role cannot do this", { status: 403 });

  const b = await req.json().catch(() => ({}));
  const qty = Math.round(Number(b.qty));
  const ok = itemNames.includes(b.item) && genders.includes(b.gender) && sizes.includes(b.size) && qty >= 1 && qty <= 5000;
  if (!ok) return new Response("Check item, gender, size and quantity", { status: 400 });
  return Response.json(stockAdd({ item: b.item, gender: b.gender, size: b.size, qty }), { status: 201 });
}
