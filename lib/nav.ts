import {
  Bell,
  Boxes,
  House,
  Map,
  Radar,
  Swords,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { Perm } from "./auth/roles";

/** `shade` is the wool dye: resting colour, then the lighter dye shown on hover and press. */
export type Tab = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  shade: [string, string];
  perm?: Perm;
};

export const tabs: Tab[] = [
  {
    id: "home",
    label: "Home",
    href: "/home",
    icon: House,
    shade: ["#1d2b5c", "#2f4390"],
  },
  {
    id: "map",
    label: "Map",
    href: "/map",
    icon: Map,
    shade: ["#0f4a47", "#187a74"],
    perm: "map:view",
  },
  {
    id: "quests",
    label: "Quests",
    href: "/quests",
    icon: Swords,
    shade: ["#7a1f1f", "#b8332b"],
    perm: "quest:view",
  },
  {
    id: "tonight",
    label: "Tonight",
    href: "/tonight",
    icon: Radar,
    shade: ["#4a1d4f", "#7b3280"],
    perm: "tonight:view",
  },
  {
    id: "stock",
    label: "Stock",
    href: "/stock",
    icon: Boxes,
    shade: ["#6e4710", "#a96f14"],
    perm: "stock:manage",
  },
  {
    id: "alerts",
    label: "Alerts",
    href: "/alerts",
    icon: Bell,
    shade: ["#8a3010", "#e0561f"],
    perm: "alert:view",
  },
  {
    id: "me",
    label: "Me",
    href: "/me",
    icon: UserRound,
    shade: ["#2c313d", "#6b7385"],
  },
];
