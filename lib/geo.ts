export const HUB = { lat: 28.6315, lng: 77.2167 };

/** Flat-earth distance in km from the hub. Fine at city scale. */
export const kmFromHub = (lat: number, lng: number) => Math.hypot((lng - HUB.lng) * 97.7, (lat - HUB.lat) * 111);
export const etaMin = (km: number) => Math.max(2, Math.round((km / 20) * 60));
