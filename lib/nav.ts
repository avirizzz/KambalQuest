import { Bell, Boxes, House, Map, Radar, Swords, UserRound, type LucideIcon } from "lucide-react";
import type { Perm } from "./auth/roles";

/** `dock: false` keeps a tab out of the phone dock. It still shows in the desktop sidebar. */
export type Tab = { id: string; label: string; href: string; icon: LucideIcon; live?: boolean; perm?: Perm; dock?: boolean };

export const tabs: Tab[] = [
  { id: "home", label: "Home", href: "/home", icon: House, live: true },
  { id: "map", label: "Map", href: "/map", icon: Map, live: true, perm: "map:view" },
  { id: "quests", label: "Quests", href: "/quests", icon: Swords, live: true, perm: "quest:view" },
  { id: "tonight", label: "Tonight", href: "/tonight", icon: Radar, live: true, perm: "tonight:view", dock: false },
  { id: "stock", label: "Stock", href: "/stock", icon: Boxes, live: true, perm: "stock:manage", dock: false },
  { id: "alerts", label: "Alerts", href: "/alerts", icon: Bell, live: true, perm: "alert:view" },
  { id: "me", label: "Me", href: "/me", icon: UserRound, live: true },
];
