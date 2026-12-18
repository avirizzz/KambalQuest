"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import type { Tab } from "@/lib/nav";

export function NavItem({ tab }: { tab: Tab }) {
  const active = usePathname() === tab.href;
  const Icon = tab.icon;
  const cls = clsx(
    "label flex items-center gap-3 px-4 py-3.5 transition-colors duration-300 ease-snap",
    active ? "bg-gold text-night" : "text-mute",
    tab.live ? !active && "hover:text-fg" : "opacity-50",
  );
  const body = (
    <>
      <Icon className="size-4.5" strokeWidth={active ? 2.2 : 1.7} />
      <span>{tab.label}</span>
      {!tab.live && <span className="ml-auto text-[10px]">soon</span>}
    </>
  );
  if (!tab.live) return <span className={cls} aria-disabled>{body}</span>;
  return (
    <Link href={tab.href} className={cls} aria-current={active ? "page" : undefined}>
      {body}
    </Link>
  );
}
