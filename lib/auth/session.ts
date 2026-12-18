import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { can, type Perm } from "./roles";
import { COOKIE, verify } from "./token";

export async function getSession() {
  return verify((await cookies()).get(COOKIE)?.value);
}

export async function requireSession() {
  const user = await getSession();
  if (!user) redirect("/signin");
  return user;
}

/** For pages: signed out goes to sign-in, signed in without the permission goes home. */
export async function requirePerm(perm: Perm) {
  const user = await requireSession();
  if (!can(user.role, perm)) redirect("/home");
  return user;
}
