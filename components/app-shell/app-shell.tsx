"use client";

import type { PropsWithChildren } from "react";

import { MobileBottomNav } from "@/components/app-shell/mobile-bottom-nav";
import { Sidebar } from "@/components/app-shell/sidebar";
import { Topbar } from "@/components/app-shell/topbar";
import { useDirection } from "@/hooks/use-direction";

export function AppShell({ children }: PropsWithChildren) {
  const { direction } = useDirection();

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <div
        className={`flex min-h-screen flex-col bg-gradient-to-br from-background via-background to-surface-soft/70 ${
          direction === "rtl" ? "md:flex-row-reverse" : "md:flex-row"
        }`}
      >
        <Sidebar />

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <Topbar />

          <main className="flex-1 px-4 py-5 pb-28 md:px-6 md:py-7 md:pb-7 xl:px-8 2xl:px-10">
            {children}
          </main>

          <MobileBottomNav />
        </div>
      </div>
    </div>
  );
}
