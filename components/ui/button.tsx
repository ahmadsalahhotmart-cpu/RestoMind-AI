import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border text-body-small font-medium shadow-soft transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-primary text-text-inverse hover:bg-primary-hover",
        secondary:
          "border-border-subtle bg-surface text-text-primary hover:bg-surface-soft",
        ghost:
          "border-transparent bg-transparent text-text-secondary shadow-none hover:bg-surface-soft hover:text-text-primary",
        danger:
          "border-transparent bg-accent-danger text-text-inverse hover:bg-accent-danger",
        ai: "border-transparent bg-accent-ai text-text-inverse hover:bg-accent-ai",
        outline:
          "border-border-subtle bg-transparent text-text-primary shadow-none hover:bg-surface-soft",
      },
      size: {
        sm: "h-9 px-3",
        md: "h-11 px-4",
        lg: "h-12 px-5",
        icon: "h-11 w-11 px-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
