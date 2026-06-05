"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

type TooltipContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  contentId: string;
};

const TooltipContext = React.createContext<TooltipContextValue | null>(null);

function useTooltipContext() {
  const context = React.useContext(TooltipContext);

  if (!context) {
    throw new Error("Tooltip components must be used within Tooltip");
  }

  return context;
}

export function Tooltip({
  children,
  defaultOpen = false,
}: React.PropsWithChildren<{ defaultOpen?: boolean }>) {
  const [open, setOpen] = React.useState(defaultOpen);
  const contentId = React.useId();

  React.useEffect(() => {
    if (!open) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <TooltipContext.Provider value={{ open, setOpen, contentId }}>
      <span className="relative inline-flex">{children}</span>
    </TooltipContext.Provider>
  );
}

export function TooltipTrigger({
  children,
}: {
  children: React.ReactElement<any>;
}) {
  const { contentId, open, setOpen } = useTooltipContext();

  return React.cloneElement(children, {
    "aria-describedby": open ? contentId : undefined,
    onMouseEnter: (event: React.MouseEvent) => {
      children.props.onMouseEnter?.(event);
      setOpen(true);
    },
    onMouseLeave: (event: React.MouseEvent) => {
      children.props.onMouseLeave?.(event);
      setOpen(false);
    },
    onFocus: (event: React.FocusEvent) => {
      children.props.onFocus?.(event);
      setOpen(true);
    },
    onBlur: (event: React.FocusEvent) => {
      children.props.onBlur?.(event);
      setOpen(false);
    },
  });
}

export function TooltipContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { contentId, open } = useTooltipContext();

  if (!open) {
    return null;
  }

  return (
    <div
      id={props.id ?? contentId}
      role="tooltip"
      className={cn(
        "absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 rounded-lg bg-text-primary px-3 py-1.5 text-caption text-text-inverse shadow-card",
        className
      )}
      {...props}
    />
  );
}
