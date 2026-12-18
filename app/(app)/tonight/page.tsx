import { Guard } from "@/components/session/Guard";
import { TonightScreen } from "@/components/ops/TonightScreen";

export default function TonightPage() {
  return (
    <Guard perm="tonight:view">
      <TonightScreen />
    </Guard>
  );
}
