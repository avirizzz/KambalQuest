"use client";

import { usePathname } from "next/navigation";
import { Menu } from "@/components/nav/Menu";
import { useTabs } from "@/components/nav/useTabs";

export function TopBar() {
  const path = usePathname();
  const here = useTabs().find((t) => t.href === path);
  return (
    <header className="mx-auto max-w-6xl px-[5vw] py-5 lg:px-8 lg:py-8">
      <div className="flex items-center justify-between">
        <Menu />
        {here && <span className="label text-mute">{here.label}</span>}
      </div>
      <div className="mt-8 hidden lg:block">
        <p className="label text-mute">Delhi NCR</p>
        <h1 className="mt-1 text-6xl leading-none tracking-tight">
          Tonight&apos;s plan
        </h1>
      </div>
    </header>
  );
}
