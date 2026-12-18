import {
  BellRing, Boxes, Eye, Gift, HandHeart, HeartHandshake, MapPin, MessageCircle, Navigation,
  PackageCheck, Phone, Radar, Route, Share2, Snowflake, UserPlus, Users, type LucideIcon,
} from "lucide-react";

import type { Perm, RoleId } from "./auth/roles";
import type { Draft } from "./requests/types";

export type { RoleId };
/**
 * `open` opens the composer, `href` navigates, `go` runs a quest action.
 * `needsQuest` hides it until the user has accepted a quest. `perm` gates who sees it.
 */
export type Action = {
  label: string; icon: LucideIcon; perm: Perm;
  open?: Draft; href?: string; go?: "navigate" | "complete" | "share"; needsQuest?: boolean;
};
export type Role = { id: RoleId; label: string; line: string; blurb: string; icon: LucideIcon; actions: Action[] };

export const roles: Role[] = [
  {
    id: "seeker", label: "Seeker", icon: Phone,
    line: "Say what you need. No sign-up.",
    blurb: "Need warmth tonight? Tell us what and where. A helper comes to you.",
    actions: [
      { label: "I need…", icon: Snowflake, perm: "request:create", open: { kind: "need" } },
      { label: "Call a helper", icon: MessageCircle, perm: "message:send", open: { kind: "message" } },
    ],
  },
  {
    id: "volunteer", label: "Volunteer", icon: HeartHandshake,
    line: "Deliver, spot, donate or join a drive.",
    blurb: "Deliver, report spots, donate or join a drive. Switch any night. Work alone or with an NGO.",
    actions: [
      { label: "Quests near you", icon: Route, perm: "quest:view", href: "/quests" },
      { label: "Navigate", icon: Navigation, perm: "request:accept", go: "navigate", needsQuest: true },
      { label: "Mark delivered", icon: PackageCheck, perm: "request:complete", go: "complete", needsQuest: true },
      { label: "Report a spot", icon: Eye, perm: "spot:report", open: { kind: "spot" } },
      { label: "Verify a spot", icon: Eye, perm: "spot:verify", href: "/quests" },
      { label: "Share alert", icon: Share2, perm: "spot:report", go: "share" },
      { label: "Donate…", icon: Gift, perm: "donation:create", open: { kind: "donation" } },
      { label: "Drop-off points", icon: MapPin, perm: "map:view", href: "/map" },
      { label: "Join a drive", icon: HandHeart, perm: "activity:join", href: "/alerts" },
      { label: "Raise for a seeker", icon: UserPlus, perm: "request:behalf", open: { kind: "need", behalf: true } },
    ],
  },
  {
    id: "coordinator", label: "Coordinator", icon: Radar,
    line: "Run the night: people, stock, drives.",
    blurb: "Track active jobs and recent spots, manage stock and post drives for your NGO.",
    actions: [
      { label: "Run tonight", icon: Radar, perm: "tonight:view", href: "/tonight" },
      { label: "Stock levels", icon: Boxes, perm: "stock:manage", href: "/stock" },
      { label: "Post an alert", icon: BellRing, perm: "alert:send", href: "/alerts" },
      { label: "Raise for a seeker", icon: Users, perm: "request:behalf", open: { kind: "need", behalf: true } },
    ],
  },
];

export const steps = [
  { title: "Spot", text: "Drop a pin where someone sleeps out. Ten seconds." },
  { title: "Score", text: "Wind chill, smog and fog become a need score per hex." },
  { title: "Route", text: "Stock split fairly. Shortest round for each volunteer." },
  { title: "Deliver", text: "Arrive, unlock, hand over. The hex turns warm." },
];

export const hood = [
  { title: "Need score", tag: "H3 · Open-Meteo · AQI" },
  { title: "Fair split", tag: "LP · HiGHS · shadow prices" },
  { title: "Short routes", tag: "CVRP · OR-Tools · Amazon Location" },
  { title: "Proof of walk", tag: "Geofence · photo" },
];

export const facts = [
  { to: 40, label: "seeded sleeping spots" },
  { to: 8, label: "H3 resolution · ~0.7 km² per hex" },
  { to: 75, label: "metres to unlock a quest" },
];

export const impact = [
  { label: "Blankets given", value: "128" },
  { label: "Spots covered", value: "36" },
  { label: "Volunteers", value: "54" },
];

export const zoneNames = [
  "Kashmere Gate", "Nizamuddin", "Sarai Kale Khan", "Old Delhi Station",
  "Anand Vihar ISBT", "Connaught Place", "AIIMS flyover", "Yamuna Pushta",
];
