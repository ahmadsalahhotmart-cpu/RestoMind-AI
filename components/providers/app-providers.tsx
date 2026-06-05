"use client";

import type { PropsWithChildren } from "react";

import { AuthProvider } from "@/components/providers/auth-provider";
import { DirectionProvider } from "@/components/providers/direction-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ToastProvider } from "@/components/ui/toast";

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <DirectionProvider>
          <ToastProvider>{children}</ToastProvider>
        </DirectionProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
