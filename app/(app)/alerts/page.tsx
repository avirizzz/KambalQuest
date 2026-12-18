import { Guard } from "@/components/session/Guard";
import { AlertsScreen } from "@/components/ops/AlertsScreen";

export default function AlertsPage() {
  return (
    <Guard perm="alert:view">
      <AlertsScreen />
    </Guard>
  );
}
