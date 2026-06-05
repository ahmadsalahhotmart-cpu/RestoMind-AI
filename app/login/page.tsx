"use client";

import * as React from "react";
import { LockKeyhole, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const fallbackRedirectPath = "/app/dashboard";

function getSafeRedirectPath() {
  if (typeof window === "undefined") {
    return fallbackRedirectPath;
  }

  const redirectTo = new URLSearchParams(window.location.search).get("redirectTo");

  if (!redirectTo || !redirectTo.startsWith("/app")) {
    return fallbackRedirectPath;
  }

  return redirectTo;
}

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const supabase = getSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setError("The email or password does not match the demo access account.");
        return;
      }

      window.location.assign(getSafeRedirectPath());
    });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-surface-soft to-primary-soft/50 px-4 py-10 text-text-primary">
      <div className="w-full max-w-md space-y-6">
        <div className="space-y-3 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-text-inverse shadow-card">
            <LockKeyhole className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <p className="text-caption font-semibold uppercase tracking-[0.14em] text-primary">
              RestoMind AI
            </p>
            <h1 className="text-h2 font-semibold tracking-[-0.03em]">Demo Access</h1>
            <p className="text-body-small text-text-secondary">
              Sign in with the approved demo account to access the operations workspace.
            </p>
          </div>
        </div>

        <Card className="overflow-hidden rounded-2xl border-border-subtle bg-surface/95 shadow-card backdrop-blur">
          <CardHeader className="border-b border-border-subtle bg-surface-soft/70">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-ai-soft text-accent-ai shadow-soft">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <CardTitle className="text-title">Secure Preview Login</CardTitle>
                <p className="text-body-small text-text-secondary">
                  Internal demo route protection is active.
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 p-6">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="space-y-2">
                <span className="text-body-small font-medium text-text-primary">Email</span>
                <Input
                  value={email}
                  type="email"
                  autoComplete="email"
                  placeholder="demo@restomind.sa"
                  required
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>

              <label className="space-y-2">
                <span className="text-body-small font-medium text-text-primary">Password</span>
                <Input
                  value={password}
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter demo password"
                  required
                  onChange={(event) => setPassword(event.target.value)}
                />
              </label>

              {error ? (
                <div className="rounded-2xl border border-accent-danger/30 bg-accent-danger-soft px-4 py-3 text-body-small font-medium text-accent-danger">
                  {error}
                </div>
              ) : null}

              <Button type="submit" size="lg" className="w-full" disabled={isPending}>
                {isPending ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <p className="text-center text-caption text-text-secondary">
              Access is limited to approved demo users.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
