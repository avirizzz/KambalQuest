import { NextResponse, type NextRequest } from "next/server";
import { can } from "@/lib/auth/roles";
import { routePerms } from "@/lib/auth/routes";
import { COOKIE, verify } from "@/lib/auth/token";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const user = await verify(req.cookies.get(COOKIE)?.value);

  if (pathname === "/signin") return user ? NextResponse.redirect(new URL("/home", req.url)) : NextResponse.next();
  if (!user) return NextResponse.redirect(new URL("/signin", req.url));

  const need = routePerms[pathname];
  if (need && !can(user.role, need)) return NextResponse.redirect(new URL("/home", req.url));
  return NextResponse.next();
}

// Matcher must be static. Keep in step with appRoutes in lib/auth/routes.ts.
export const config = { matcher: ["/home", "/map", "/quests", "/alerts", "/me", "/signin"] };
