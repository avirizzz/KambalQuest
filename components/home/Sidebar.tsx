"use client";

import { Plus } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { useLive } from "@/components/live/RequestsProvider";
import { useTabs } from "@/components/nav/useTabs";
import { useCreateAction } from "./useCreateAction";
import { NavItem } from "./NavItem";
import { RoleBadge } from "./RoleBadge";

export function Sidebar() {
  const tabs = useTabs();
  const create = useCreateAction();
  const { openComposer } = useLive();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col gap-8 border-r border-fg/15 bg-night p-6 lg:flex">
      <Logo />
      <nav className="flex flex-col">
        {tabs.map((t) => (
          <NavItem key={t.id} tab={t} />
        ))}
      </nav>
      {create?.open && (
        <button
          onClick={() => openComposer(create.open!)}
          className="cta justify-center border-gold bg-gold text-night hover:border-fg hover:bg-fg hover:text-page"
        >
          <Plus className="size-4" /> {create.label}
        </button>
      )}
      <RoleBadge />
    </aside>
  );
}
