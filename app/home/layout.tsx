import type { ReactNode } from "react";
import Backdrop from "@/components/ui/Backdrop";
import { RoleProvider } from "@/components/home/RoleProvider";
import { Sidebar } from "@/components/home/Sidebar";
import { TabBar } from "@/components/home/TabBar";
import { TopBar } from "@/components/home/TopBar";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <RoleProvider>
      <Backdrop src="/images/avenue.jpg" fixed fade="from-mist/70 via-mist/85 to-mist" />
      <Sidebar />
      <div className="relative lg:pl-72">
        <TopBar />
        <main className="mx-auto max-w-6xl px-4 pb-28 lg:px-8 lg:pb-10">{children}</main>
      </div>
      <TabBar />
    </RoleProvider>
  );
}
