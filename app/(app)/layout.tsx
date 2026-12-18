import { Suspense, type ReactNode } from "react";
import { TopBar } from "@/components/home/TopBar";
import { Composer } from "@/components/live/Composer";
import { RequestPopup } from "@/components/live/RequestPopup";
import { RequestsProvider } from "@/components/live/RequestsProvider";
import { SwipeNav } from "@/components/nav/SwipeNav";
import { SessionProvider } from "@/components/session/SessionProvider";
import { requireSession } from "@/lib/auth/session";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-night" />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: ReactNode }) {
  const user = await requireSession();
  return (
    <SessionProvider user={user}>
      <RequestsProvider>
        <TopBar />
        <main className="mx-auto max-w-6xl px-[5vw] pb-10 lg:px-8">{children}</main>
        <SwipeNav />
        <RequestPopup />
        <Composer />
      </RequestsProvider>
    </SessionProvider>
  );
}
