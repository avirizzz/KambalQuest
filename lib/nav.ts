import { Bell, House, Map, Swords, UserRound, type LucideIcon } from "lucide-react";

export type Tab = { id: string; label: string; href: string; icon: LucideIcon; live?: boolean };

export const tabs: Tab[] = [
  { id: "home", label: "Home", href: "/home", icon: House, live: true },
  { id: "map", label: "Map", href: "/map", icon: Map },
  { id: "quests", label: "Quests", href: "/quests", icon: Swords },
  { id: "alerts", label: "Alerts", href: "/alerts", icon: Bell },
  { id: "me", label: "Me", href: "/me", icon: UserRound },
];
