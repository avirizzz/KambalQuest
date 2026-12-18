import type { ReactNode } from "react";
import { RoleProvider } from "@/components/home/RoleProvider";
import { Sidebar } from "@/components/home/Sidebar";
import { TabBar } from "@/components/home/TabBar";
import { TopBar } from "@/components/home/TopBar";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <RoleProvider>
      <Sidebar />
      <div className="lg:pl-64">
        <TopBar />
        <main className="mx-auto max-w-6xl px-[5vw] pb-28 lg:px-8 lg:pb-10">{children}</main>
      </div>
      <TabBar />
    </RoleProvider>
  );
}
