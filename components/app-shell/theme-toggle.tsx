"use client";

import { Monitor, Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/use-theme";

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const Icon =
    theme === "system" ? Monitor : resolvedTheme === "dark" ? Moon : Sun;

  const handleToggle = () => {
    if (theme === "system") {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
      return;
    }

    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle theme"
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-surface text-text-secondary shadow-soft duration-fast hover:bg-surface-soft hover:text-text-primary"
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}
