"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Bell, LogOut, Search, Sparkles, UserCircle } from "lucide-react";

import { BranchSelector } from "@/components/app-shell/branch-selector";
import { sidebarNavigationSections } from "@/components/app-shell/sidebar";
import { ThemeToggle } from "@/components/app-shell/theme-toggle";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/components/providers/auth-provider";
import { useDirection } from "@/hooks/use-direction";

const searchableNavItems = sidebarNavigationSections.flatMap((section) =>
  section.items.map((item) => ({ ...item, section: section.title }))
);

export function Topbar() {
  const { direction } = useDirection();
  const { session, loading, signOut } = useAuth();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [signingOut, startSignOutTransition] = React.useTransition();

  const userEmail = session?.user.email;

  function handleSignOut() {
    startSignOutTransition(async () => {
      await signOut();
      window.location.assign("/login");
    });
  }

  const filteredItems = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return searchableNavItems;
    }

    return searchableNavItems.filter((item) =>
      `${item.label} ${item.section} ${item.href}`.toLowerCase().includes(normalizedQuery)
    );
  }, [query]);

  return (
    <header className="sticky top-0 z-30 border-border-subtle border-b bg-background/95 backdrop-blur">
      <div className="flex flex-wrap items-center gap-3 px-4 py-3 md:px-6 xl:px-8">
        <BranchSelector />

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className={`flex min-w-[16rem] flex-1 items-center gap-3 rounded-xl border border-border-subtle bg-surface px-4 py-3 text-body-small text-text-secondary shadow-soft duration-fast hover:bg-surface-soft ${
            direction === "rtl" ? "text-right" : "text-left"
          }`}
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="truncate">Search orders, menu, and insights...</span>
          <Sparkles className="ms-auto h-4 w-4 shrink-0 text-accent-ai" />
        </button>

        <div className="ms-auto flex items-center gap-2">
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-surface text-text-secondary shadow-soft duration-fast hover:bg-surface-soft hover:text-text-primary"
          >
            <Bell className="h-5 w-5" />
          </button>

          <ThemeToggle />
          <div className="flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-2.5 py-2 text-body-small text-text-secondary shadow-soft">
            <UserCircle className="h-5 w-5 shrink-0 text-primary" />
            <span className="hidden max-w-[12rem] truncate sm:inline">
              {loading ? "Checking session" : userEmail ?? "Demo user"}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="flex h-8 items-center gap-1.5 rounded-lg px-2 text-caption font-semibold text-text-secondary transition-colors duration-fast hover:bg-surface-soft hover:text-text-primary disabled:pointer-events-none disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden lg:inline">{signingOut ? "Signing out" : "Sign out"}</span>
            </button>
          </div>
        </div>
      </div>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-w-2xl rounded-2xl p-0" showCloseButton>
          <DialogHeader className="border-b border-border-subtle p-5 pe-12">
            <DialogTitle>Search Workspace</DialogTitle>
            <DialogDescription>
              Jump to orders, kitchen, menu, finance, dashboard, or AI workspaces.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 p-5">
            <label className="flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface-soft px-4 py-3 shadow-soft">
              <Search className="h-4 w-4 shrink-0 text-text-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search workspace sections..."
                className="min-w-0 flex-1 bg-transparent text-body text-text-primary outline-none placeholder:text-text-muted"
              />
              <Sparkles className="h-4 w-4 shrink-0 text-accent-ai" />
            </label>

            <div className="space-y-2">
              {filteredItems.length === 0 ? (
                <div className="rounded-2xl border border-border-subtle bg-surface-soft p-5 text-body-small text-text-secondary">
                  No workspace shortcuts match that search.
                </div>
              ) : (
                filteredItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface px-4 py-3 shadow-soft transition-colors duration-fast hover:bg-primary-soft"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-soft text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-body font-semibold text-text-primary">
                          {item.label}
                        </span>
                        <span className="block text-caption text-text-muted">
                          {item.section}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-text-muted" />
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
