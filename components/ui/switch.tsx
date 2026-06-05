"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

export type SwitchProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange">;

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked,
      defaultChecked = false,
      disabled,
      onCheckedChange,
      className,
      type = "button",
      ...props
    },
    ref
  ) => {
    const isControlled = checked !== undefined;
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
    const currentChecked = isControlled ? checked : internalChecked;

    const toggle = () => {
      if (disabled) {
        return;
      }

      const nextChecked = !currentChecked;

      if (!isControlled) {
        setInternalChecked(nextChecked);
      }

      onCheckedChange?.(nextChecked);
    };

    return (
      <button
        ref={ref}
        type={type}
        role="switch"
        aria-checked={currentChecked}
        disabled={disabled}
        onClick={toggle}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-pill border border-transparent transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
          currentChecked ? "bg-primary" : "bg-surface-muted",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "block h-5 w-5 rounded-pill bg-surface shadow-soft transition-transform duration-fast",
            currentChecked
              ? "ltr:translate-x-5 rtl:-translate-x-5"
              : "ltr:translate-x-0.5 rtl:-translate-x-0.5"
          )}
        />
      </button>
    );
  }
);

Switch.displayName = "Switch";
