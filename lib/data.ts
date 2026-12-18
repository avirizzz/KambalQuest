import {
  BellRing, Boxes, Camera, ClipboardList, Eye, Footprints, Gift, HandHeart, MapPin,
  MessageCircle, Navigation, PackageCheck, Phone, Radar, Route, Share2, Shirt, Snowflake,
  Users, Wind, type LucideIcon,
} from "lucide-react";

export type RoleId = "spotter" | "volunteer" | "donor" | "coordinator" | "seeker";
type Action = { label: string; icon: LucideIcon };
export type Role = { id: RoleId; label: string; blurb: string; icon: LucideIcon; tone: string; actions: Action[] };

export const roles: Role[] = [
  {
    id: "spotter", label: "Spotter", icon: Eye, tone: "bg-sky",
    blurb: "Find people sleeping out in the cold and report the spot.",
    actions: [
      { label: "Report a spot", icon: MapPin },
      { label: "Add a photo", icon: Camera },
      { label: "Share alert", icon: Share2 },
      { label: "Verify a spot", icon: Eye },
    ],
  },
  {
    id: "volunteer", label: "Volunteer", icon: Footprints, tone: "bg-sage",
    blurb: "Pick up a route and deliver blankets before midnight.",
    actions: [
      { label: "Tonight's route", icon: Route },
      { label: "Claim a quest", icon: PackageCheck },
      { label: "Navigate", icon: Navigation },
      { label: "Mark delivered", icon: ClipboardList },
    ],
  },
  {
    id: "donor", label: "Donor", icon: HandHeart, tone: "bg-rose",
    blurb: "Give blankets and jackets. We find who needs them most.",
    actions: [
      { label: "Donate a blanket", icon: Gift },
      { label: "Jacket swap", icon: Shirt },
      { label: "Drop-off points", icon: MapPin },
      { label: "My impact", icon: Snowflake },
    ],
  },
  {
    id: "coordinator", label: "Coordinator", icon: Radar, tone: "bg-amber",
    blurb: "Run the night: stock, routes and live priorities for your zone.",
    actions: [
      { label: "Run tonight", icon: Radar },
      { label: "Stock levels", icon: Boxes },
      { label: "Volunteers", icon: Users },
      { label: "Send alert", icon: BellRing },
    ],
  },
  {
    id: "seeker", label: "Seeker", icon: Phone, tone: "bg-haze",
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
  { icon: Eye, title: "Spot", text: "Anyone reports a cold spot in seconds. Photos optional, location automatic." },
  { icon: Wind, title: "Score", text: "Live wind chill, smog and fog turn every H3 hex into a need score." },
  { icon: Route, title: "Route", text: "A solver splits stock fairly and plans the shortest rounds for volunteers." },
  { icon: PackageCheck, title: "Deliver", text: "Quests unlock on arrival. Handover closes the loop and updates the map." },
];

export const quests = [
  { id: "q1", title: "Drop 12 blankets", where: "Nizamuddin Bridge", dist: "1.2 km", tone: "bg-amber" },
  { id: "q2", title: "Verify a sleeping spot", where: "Kashmere Gate ISBT", dist: "2.4 km", tone: "bg-sky" },
  { id: "q3", title: "Jacket swap pickup", where: "Hauz Khas", dist: "3.1 km", tone: "bg-rose" },
  { id: "q4", title: "Warm tea run", where: "Sarai Kale Khan", dist: "4.0 km", tone: "bg-sage" },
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

export const formulas = [
  "WCI = 13.12 + 0.6215T − 11.37V^0.16 + 0.3965T·V^0.16",
  "need = pop × (0.5·chill + 0.2·aqi + 0.1·fog + 0.2·unmet)",
  "min Σ cost·x  s.t. stock, demand ≥ 0   (LP)",
];

export const solverChips = ["H3 hex grid", "LP · HiGHS", "CVRP · OR-Tools", "Beta presence model"];
export const awsChips = [
  "Amplify", "Step Functions", "Lambda", "DynamoDB", "EventBridge",
  "Location Service", "Rekognition", "Bedrock",
];
