import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-pill px-2.5 py-1 text-caption font-medium transition-colors duration-fast",
  {
    variants: {
      variant: {
        primary: "bg-primary-soft text-primary",
        secondary: "bg-surface-muted text-text-secondary",
        outline: "border border-border-subtle bg-surface text-text-primary",
        success: "bg-accent-success-soft text-accent-success",
        warning: "bg-accent-warning-soft text-accent-warning",
        danger: "bg-accent-danger-soft text-accent-danger",
        ai: "bg-accent-ai-soft text-accent-ai",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
