import { DesktopHome } from "@/components/home/DesktopHome";
import { MobileHome } from "@/components/home/MobileHome";

export default function HomePage() {
  return (
    <>
      <MobileHome className="lg:hidden" />
      <DesktopHome className="hidden lg:grid" />
    </>
  );
}
