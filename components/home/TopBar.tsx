import { Bell } from "lucide-react";
import Logo from "@/components/ui/Logo";

const bell = (
  <button aria-label="Alerts" className="edge grid size-10 place-items-center rounded-full bg-white/70">
    <Bell className="size-5" />
  </button>
);

export function TopBar() {
  return (
    <header className="flex items-center justify-between py-4">
      <div className="lg:hidden">
        <Logo />
      </div>
      <div className="hidden lg:block">
        <p className="text-sm text-slate">Delhi NCR</p>
        <h1 className="font-display text-3xl font-bold tracking-tight">Tonight&apos;s plan</h1>
      </div>
      {bell}
    </header>
  );
}
