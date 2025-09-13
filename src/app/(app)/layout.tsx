
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";
import Loading from "./loading";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppSidebar />
      <main className="flex-1 overflow-y-auto p-4 lg:p-6 md:ml-[16rem]">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 sticky top-0 z-30 lg:h-[60px] lg:px-6 md:hidden">
            <SidebarTrigger />
        </header>
        <div className="py-6">
          <React.Suspense fallback={<Loading />}>
            {children}
          </React.Suspense>
        </div>
      </main>
    </>
  );
}
