"use client";

import { useEffect } from "react";

import { ErrorState, RetryButton } from "@/components/ui/error-state";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <ErrorState
      title="Failed to load dashboard"
      description="There was a problem loading the dashboard. Please try again."
      retry={<RetryButton onClick={reset}>Try again</RetryButton>}
    />
  );
}