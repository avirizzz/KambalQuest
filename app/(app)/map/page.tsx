import { Guard } from "@/components/session/Guard";
import { MapScreen } from "@/components/map/MapScreen";

export default function MapPage() {
  return (
    <Guard perm="map:view">
      <MapScreen />
    </Guard>
  );
}
