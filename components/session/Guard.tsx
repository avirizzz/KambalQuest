import { Suspense, type ReactNode } from "react";
import { requirePerm } from "@/lib/auth/session";
import type { Perm } from "@/lib/auth/roles";

async function Check({ perm, children }: { perm: Perm; children: ReactNode }) {
  await requirePerm(perm);
  return children;
}

/** Server-side permission check. Redirects home when the role lacks `perm`. */
export function Guard({ perm, children }: { perm: Perm; children: ReactNode }) {
  return (
    <Suspense>
      <Check perm={perm}>{children}</Check>
    </Suspense>
  );
}
