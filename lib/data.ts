import {
  BellRing, Boxes, Camera, ClipboardList, Eye, Footprints, Gift, HandHeart, MapPin,
  MessageCircle, Navigation, PackageCheck, Phone, Radar, Route, Share2, Shirt, Snowflake,
  Users, type LucideIcon,
} from "lucide-react";

import type { Perm, RoleId } from "./auth/roles";
import type { Kind } from "./requests/types";

export type { RoleId };
/** `kind` opens the request composer, `href` navigates, `perm` gates who sees it. */
type Action = { label: string; icon: LucideIcon; perm: Perm; kind?: Kind; href?: string };
export type Role = { id: RoleId; label: string; line: string; blurb: string; icon: LucideIcon; actions: Action[] };

export const roles: Role[] = [
  {
    id: "spotter", label: "Spotter", icon: Eye,
    line: "Report a sleeping spot.",
    blurb: "Find people sleeping out in the cold and report the spot.",
    actions: [
      { label: "Report a spot", icon: MapPin, perm: "spot:report", kind: "spot" },
      { label: "Add a photo", icon: Camera, perm: "spot:report" },
      { label: "Share alert", icon: Share2, perm: "spot:report" },
      { label: "Verify a spot", icon: Eye, perm: "spot:verify" },
    ],
  },
  {
    id: "volunteer", label: "Volunteer", icon: Footprints,
    line: "Take a route before midnight.",
    blurb: "Pick up a route and deliver blankets before midnight.",
    actions: [
      { label: "Tonight's route", icon: Route, perm: "quest:view", href: "/quests" },
      { label: "Claim a quest", icon: PackageCheck, perm: "request:accept", href: "/quests" },
      { label: "Navigate", icon: Navigation, perm: "request:accept" },
      { label: "Mark delivered", icon: ClipboardList, perm: "request:complete", href: "/quests" },
    ],
  },
  {
    id: "donor", label: "Donor", icon: HandHeart,
    line: "Give blankets. We place them.",
    blurb: "Give blankets and jackets. We find who needs them most.",
    actions: [
      { label: "Donate a blanket", icon: Gift, perm: "donation:create" },
      { label: "Jacket swap", icon: Shirt, perm: "donation:create" },
      { label: "Drop-off points", icon: MapPin, perm: "map:view", href: "/map" },
      { label: "My impact", icon: Snowflake, perm: "donation:create" },
    ],
  },
  {
    id: "coordinator", label: "Coordinator", icon: Radar,
    line: "Run stock, routes, priorities.",
    blurb: "Run the night: stock, routes and live priorities for your zone.",
    actions: [
      { label: "Run tonight", icon: Radar, perm: "quest:view", href: "/quests" },
      { label: "Stock levels", icon: Boxes, perm: "stock:manage" },
      { label: "Volunteers", icon: Users, perm: "stock:manage" },
      { label: "Send alert", icon: BellRing, perm: "alert:send" },
    ],
  },
  {
    id: "seeker", label: "Seeker", icon: Phone,
    line: "Share where you are. No sign-up.",
    blurb: "Need warmth tonight? Tell us where you are. No sign-up needed.",
    actions: [
      { label: "I need a blanket", icon: Snowflake, perm: "request:create", kind: "blanket" },
      { label: "Nearest shelter", icon: MapPin, perm: "request:create" },
      { label: "Call a helper", icon: Phone, perm: "request:create" },
      { label: "Message us", icon: MessageCircle, perm: "request:create" },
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
