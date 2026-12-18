import { NextResponse } from "next/server";
import { COOKIE, MAX_AGE, sign } from "@/lib/auth/token";
import { users } from "@/lib/auth/users";

export async function POST(req: Request) {
  const form = await req.formData();
  const user = users.find((u) => u.id === form.get("user"));
  if (!user) return NextResponse.redirect(new URL("/signin", req.url), 303);

  const res = NextResponse.redirect(new URL("/home", req.url), 303);
  res.cookies.set(COOKIE, await sign(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
  return res;
}
