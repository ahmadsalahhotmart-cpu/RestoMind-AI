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
    console.error("AI error:", error);
  }, [error]);

  return (
    <ErrorState
      title="Failed to load AI"
      description="There was a problem loading the AI daily brief. Please try again."
      retry={<RetryButton onClick={reset}>Try again</RetryButton>}
    />
  );
}