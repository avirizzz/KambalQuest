import { can } from "@/lib/auth/roles";
import type { SessionUser } from "@/lib/auth/users";
import type { Req } from "./types";

/** Helpers see every request. Everyone else sees only what they created. */
export const canSee = (user: SessionUser, r: Req) => can(user.role, "request:viewAll") || r.by.id === user.id;
