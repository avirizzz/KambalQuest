import { Plus } from "lucide-react";
import { NavItem } from "./NavItem";

export function TabBar() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-fg/15 bg-night px-2 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-1 lg:hidden"
    >
      <NavItem id="home" variant="tab" />
      <NavItem id="map" variant="tab" />
      <button
        aria-label="Report a spot"
        className="-mt-8 grid size-14 place-items-center border border-gold bg-gold text-night transition-colors duration-300 ease-snap active:bg-fg"
      >
        <Plus className="size-6" strokeWidth={2.2} />
      </button>
      <NavItem id="quests" variant="tab" />
      <NavItem id="me" variant="tab" />
    </nav>
  );
}
