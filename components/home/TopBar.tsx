"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { useCan } from "@/components/session/SessionProvider";

export function TopBar() {
  const alerts = useCan("alert:view");
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-[5vw] py-5 lg:px-8 lg:py-8">
      <div className="lg:hidden">
        <Logo />
      </div>
      <div className="hidden lg:block">
        <p className="label text-mute">Delhi NCR</p>
        <h1 className="mt-1 text-6xl leading-none tracking-tight">Tonight&apos;s plan</h1>
      </div>
      {alerts && (
        <Link
          href="/alerts"
          aria-label="Alerts"
          className="grid size-11 place-items-center border border-fg/15 transition-colors duration-300 ease-snap hover:border-gold hover:text-gold"
        >
          <Bell className="size-5" />
        </Link>
      )}
    </header>
  );
}
