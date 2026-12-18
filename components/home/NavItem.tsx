"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { tabs } from "@/lib/nav";

type Props = { id: string; variant: "side" | "tab" };

export function NavItem({ id, variant }: Props) {
  const path = usePathname();
  const tab = tabs.find((t) => t.id === id);
  if (!tab) return null;

  const Icon = tab.icon;
  const active = path === tab.href;
  const side = variant === "side";
  const cls = clsx(
    "flex items-center transition-colors",
    side
      ? "gap-3 rounded-xl px-4 py-3 text-sm font-semibold"
      : "flex-col gap-0.5 px-3 py-1.5 text-[11px] font-semibold",
    active ? (side ? "edge bg-amber" : "text-ink") : "text-slate",
    !tab.live && "opacity-50",
  );
  const body = (
    <>
      <Icon className={side ? "size-5" : "size-6"} strokeWidth={active ? 2.5 : 2} />
      <span>{tab.label}</span>
      {!tab.live && side && <span className="ml-auto text-[10px] uppercase">soon</span>}
    </>
  );

  if (!tab.live) return <span className={cls} aria-disabled>{body}</span>;
  return (
    <Link href={tab.href} className={cls} aria-current={active ? "page" : undefined}>
      {body}
    </Link>
  );
}
