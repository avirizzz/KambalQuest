export const HUB = { lat: 28.6315, lng: 77.2167 };

/** Flat-earth distance in km from the hub. Fine at city scale. */
export const kmFromHub = (lat: number, lng: number) => Math.hypot((lng - HUB.lng) * 97.7, (lat - HUB.lat) * 111);
type Pt = { lat: number; lng: number };

/** Flat-earth distance in km between two points. */
export const kmBetween = (a: Pt, b: Pt) => Math.hypot((a.lng - b.lng) * 97.7, (a.lat - b.lat) * 111);
export const etaMin = (km: number) => Math.max(2, Math.round((km / 20) * 60));
