import type { PropsWithChildren } from "react";

import { AppShell } from "@/components/app-shell/app-shell";

export default function AppAreaLayout({ children }: PropsWithChildren) {
  return <AppShell>{children}</AppShell>;
}
