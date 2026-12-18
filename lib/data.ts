import {
  BellRing, Boxes, Camera, ClipboardList, Eye, Footprints, Gift, HandHeart, MapPin,
  MessageCircle, Navigation, PackageCheck, Phone, Radar, Route, Share2, Shirt, Snowflake,
  Users, type LucideIcon,
} from "lucide-react";

export type RoleId = "spotter" | "volunteer" | "donor" | "coordinator" | "seeker";
type Action = { label: string; icon: LucideIcon };
export type Role = { id: RoleId; label: string; line: string; blurb: string; icon: LucideIcon; actions: Action[] };

export const roles: Role[] = [
  {
    id: "spotter", label: "Spotter", icon: Eye,
    line: "Report a sleeping spot.",
    blurb: "Find people sleeping out in the cold and report the spot.",
    actions: [
      { label: "Report a spot", icon: MapPin },
      { label: "Add a photo", icon: Camera },
      { label: "Share alert", icon: Share2 },
      { label: "Verify a spot", icon: Eye },
    ],
  },
  {
    id: "volunteer", label: "Volunteer", icon: Footprints,
    line: "Take a route before midnight.",
    blurb: "Pick up a route and deliver blankets before midnight.",
    actions: [
      { label: "Tonight's route", icon: Route },
      { label: "Claim a quest", icon: PackageCheck },
      { label: "Navigate", icon: Navigation },
      { label: "Mark delivered", icon: ClipboardList },
    ],
  },
  {
    id: "donor", label: "Donor", icon: HandHeart,
    line: "Give blankets. We place them.",
    blurb: "Give blankets and jackets. We find who needs them most.",
    actions: [
      { label: "Donate a blanket", icon: Gift },
      { label: "Jacket swap", icon: Shirt },
      { label: "Drop-off points", icon: MapPin },
      { label: "My impact", icon: Snowflake },
    ],
  },
  {
    id: "coordinator", label: "Coordinator", icon: Radar,
    line: "Run stock, routes, priorities.",
    blurb: "Run the night: stock, routes and live priorities for your zone.",
    actions: [
      { label: "Run tonight", icon: Radar },
      { label: "Stock levels", icon: Boxes },
      { label: "Volunteers", icon: Users },
      { label: "Send alert", icon: BellRing },
    ],
  },
  {
    id: "seeker", label: "Seeker", icon: Phone,
    line: "Share where you are. No sign-up.",
    blurb: "Need warmth tonight? Tell us where you are. No sign-up needed.",
    actions: [
      { label: "I need a blanket", icon: Snowflake },
      { label: "Nearest shelter", icon: MapPin },
      { label: "Call a helper", icon: Phone },
      { label: "Message us", icon: MessageCircle },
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

export const quests = [
  { id: "q1", title: "Drop 12 blankets", where: "Nizamuddin Bridge", dist: "1.2 km" },
  { id: "q2", title: "Verify a sleeping spot", where: "Kashmere Gate ISBT", dist: "2.4 km" },
  { id: "q3", title: "Jacket swap pickup", where: "Hauz Khas", dist: "3.1 km" },
  { id: "q4", title: "Warm tea run", where: "Sarai Kale Khan", dist: "4.0 km" },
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
