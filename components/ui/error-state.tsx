import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";
import { Button } from "./button";
import { AlertTriangle } from "lucide-react";

type ErrorStateProps = {
  title?: string;
  description?: string;
  retry?: ReactNode;
  className?: string;
};

const DEFAULT_TITLE = "Something went wrong";
const DEFAULT_DESCRIPTION = "There was a problem loading this data. Please try again.";

export function ErrorState({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  retry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-destructive/20 bg-destructive/5 px-6 py-10 text-center shadow-soft",
        className
      )}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
        <AlertTriangle className="h-7 w-7" />
      </div>

      <h3 className="text-title font-semibold text-text-primary">{title}</h3>

      {description ? (
        <p className="mt-2 max-w-md text-body text-text-secondary">
          {description}
        </p>
      ) : null}

      {retry ? (
        <div className="mt-5">
          {retry}
        </div>
      ) : null}
    </div>
  );
}

type RetryButtonProps = {
  onClick: () => void;
  children?: string;
};

export function RetryButton({ onClick, children = "Try again" }: RetryButtonProps) {
  return (
    <Button variant="outline" onClick={onClick}>
      {children}
    </Button>
  );
}