export const cities = ["Delhi", "Gurugram", "Noida", "Ghaziabad"] as const;
export type City = (typeof cities)[number];

export const areas: { name: string; city: City; lat: number; lng: number }[] = [
  { name: "Nizamuddin Bridge", city: "Delhi", lat: 28.593, lng: 77.2507 },
  { name: "Kashmere Gate ISBT", city: "Delhi", lat: 28.6675, lng: 77.229 },
  { name: "Sarai Kale Khan", city: "Delhi", lat: 28.589, lng: 77.259 },
  { name: "Old Delhi Station", city: "Delhi", lat: 28.6612, lng: 77.2275 },
  { name: "Anand Vihar ISBT", city: "Delhi", lat: 28.6469, lng: 77.316 },
  { name: "Yamuna Pushta", city: "Delhi", lat: 28.67, lng: 77.25 },
  { name: "AIIMS flyover", city: "Delhi", lat: 28.5672, lng: 77.21 },
  { name: "Connaught Place", city: "Delhi", lat: 28.6315, lng: 77.2167 },
  { name: "Hauz Khas", city: "Delhi", lat: 28.5494, lng: 77.2001 },
  { name: "Huda City Centre", city: "Gurugram", lat: 28.4595, lng: 77.0726 },
  { name: "IFFCO Chowk", city: "Gurugram", lat: 28.472, lng: 77.072 },
  { name: "Rajiv Chowk Gurugram", city: "Gurugram", lat: 28.4421, lng: 77.0265 },
  { name: "Sikanderpur Metro", city: "Gurugram", lat: 28.4811, lng: 77.0932 },
  { name: "Sector 18 Metro", city: "Noida", lat: 28.5708, lng: 77.326 },
  { name: "Botanical Garden", city: "Noida", lat: 28.5641, lng: 77.3345 },
  { name: "Sector 62 Crossing", city: "Noida", lat: 28.6272, lng: 77.3649 },
  { name: "Sector 37 Bus Stand", city: "Noida", lat: 28.5705, lng: 77.349 },
  { name: "Ghaziabad Station", city: "Ghaziabad", lat: 28.6692, lng: 77.4283 },
  { name: "Vaishali Metro", city: "Ghaziabad", lat: 28.6502, lng: 77.3405 },
  { name: "Kaushambi Bus Depot", city: "Ghaziabad", lat: 28.6455, lng: 77.3232 },
  { name: "Indirapuram Crossing", city: "Ghaziabad", lat: 28.6353, lng: 77.3689 },
];

/** Rough box around the NCR. Positions outside it are rejected. */
export const NCR = { south: 28.25, north: 28.85, west: 76.85, east: 77.7 };

export const inNcr = (lat: number, lng: number) =>
  lat >= NCR.south && lat <= NCR.north && lng >= NCR.west && lng <= NCR.east;

export function nearestArea(lat: number, lng: number) {
  const dist = (a: (typeof areas)[number]) => Math.hypot((a.lng - lng) * 0.88, a.lat - lat);
  return areas.reduce((best, a) => (dist(a) < dist(best) ? a : best));
}
