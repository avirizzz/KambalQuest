import { itemNames } from "@/lib/catalog";
import type { Ngo } from "./types";

const without = (...skip: string[]) => itemNames.filter((i) => !skip.includes(i));

/** Demo NGOs. Each is run by one coordinator and has one drop-off point. */
export const ngos: Ngo[] = [
  {
    id: "ngo-warm", name: "Warm Hands Delhi", city: "Delhi", coordinator: "u-kabir",
    drop: { place: "Warm Hands depot, Kashmere Gate", lat: 28.6671, lng: 77.2285, takes: itemNames },
  },
  {
    id: "ngo-gurugram", name: "Gurugram Gift of Warmth", city: "Gurugram", coordinator: "u-nisha",
    drop: { place: "Gift of Warmth store, Huda City Centre", lat: 28.459, lng: 77.0731, takes: without("Warm food", "Medicine") },
  },
  {
    id: "ngo-noida", name: "Noida Night Shelter Network", city: "Noida", coordinator: "",
    drop: { place: "Night shelter office, Sector 37", lat: 28.5712, lng: 77.3482, takes: without("Medicine", "Shawl") },
  },
  {
    id: "ngo-ghaziabad", name: "Ghaziabad Seva Samiti", city: "Ghaziabad", coordinator: "",
    drop: { place: "Seva Samiti hall, Vaishali", lat: 28.6498, lng: 77.341, takes: without("Tent or tarp", "Cap and gloves") },
  },
];
