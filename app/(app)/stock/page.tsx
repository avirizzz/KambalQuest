import { Guard } from "@/components/session/Guard";
import { StockScreen } from "@/components/ops/StockScreen";

export default function StockPage() {
  return (
    <Guard perm="stock:manage">
      <StockScreen />
    </Guard>
  );
}
