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
    "flex items-center transition-colors duration-300 ease-snap",
    side ? "label gap-3 px-4 py-3.5" : "label flex-col gap-1 px-3 py-2 text-[10px]",
    active ? (side ? "bg-gold text-night" : "text-gold") : "text-mute",
    !tab.live && "opacity-50",
    tab.live && !active && "hover:text-fg",
  );
  const body = (
    <>
      <Icon className={side ? "size-4.5" : "size-5.5"} strokeWidth={active ? 2.2 : 1.7} />
      <span>{tab.label}</span>
      {!tab.live && side && <span className="ml-auto text-[10px]">soon</span>}
    </>
  );

  if (!tab.live) return <span className={cls} aria-disabled>{body}</span>;
  return (
    <Link href={tab.href} className={cls} aria-current={active ? "page" : undefined}>
      {body}
    </Link>
  );
}
