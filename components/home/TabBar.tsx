import { Plus } from "lucide-react";
import { NavItem } from "./NavItem";

export function TabBar() {
  return (
    <nav
      aria-label="Main"
      className="glass fixed inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-2xl! px-2 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-1 lg:hidden"
    >
      <NavItem id="home" variant="tab" />
      <NavItem id="map" variant="tab" />
      <button
        aria-label="Report a spot"
        className="edge pop press -mt-7 grid size-14 place-items-center rounded-full bg-amber"
      >
        <Plus className="size-7" strokeWidth={2.5} />
      </button>
      <NavItem id="quests" variant="tab" />
      <NavItem id="me" variant="tab" />
    </nav>
  );
}
