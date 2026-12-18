import { Plus } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { tabs } from "@/lib/nav";
import { NavItem } from "./NavItem";
import { RoleBadge } from "./RoleBadge";

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col gap-8 border-r border-fg/15 bg-night p-6 lg:flex">
      <Logo />
      <nav className="flex flex-col">
        {tabs.map((t) => (
          <NavItem key={t.id} id={t.id} variant="side" />
        ))}
      </nav>
      <button className="cta justify-center border-gold bg-gold text-night hover:border-fg hover:bg-fg hover:text-page">
        <Plus className="size-4" /> Report a spot
      </button>
      <RoleBadge />
    </aside>
  );
}
