import { Bell, House, Map, Swords, UserRound, type LucideIcon } from "lucide-react";
import type { Perm } from "./auth/roles";

export type Tab = { id: string; label: string; href: string; icon: LucideIcon; live?: boolean; perm?: Perm };

export const tabs: Tab[] = [
  { id: "home", label: "Home", href: "/home", icon: House, live: true },
  { id: "map", label: "Map", href: "/map", icon: Map, live: true, perm: "map:view" },
  { id: "quests", label: "Quests", href: "/quests", icon: Swords, live: true, perm: "quest:view" },
  { id: "alerts", label: "Alerts", href: "/alerts", icon: Bell },
  { id: "me", label: "Me", href: "/me", icon: UserRound, live: true },
];
