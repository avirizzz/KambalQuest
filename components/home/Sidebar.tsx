import { Plus } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { tabs } from "@/lib/nav";
import { NavItem } from "./NavItem";
import { RoleBadge } from "./RoleBadge";

export function Sidebar() {
  return (
    <aside className="glass fixed inset-y-4 left-4 z-30 hidden w-64 flex-col gap-6 p-5 lg:flex">
      <Logo />
      <nav className="flex flex-col gap-1">
        {tabs.map((t) => (
          <NavItem key={t.id} id={t.id} variant="side" />
        ))}
      </nav>
      <button className="edge pop press mt-2 flex items-center justify-center gap-2 rounded-xl bg-amber py-3 font-display font-bold">
        <Plus className="size-5" /> Report a spot
      </button>
      <RoleBadge />
    </aside>
  );
}
