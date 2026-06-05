"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

type PopoverContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  contentId: string;
  triggerRef: React.RefObject<HTMLElement | null>;
};

const PopoverContext = React.createContext<PopoverContextValue | null>(null);

function composeRefs<T>(...refs: Array<React.Ref<T> | undefined>) {
  return (node: T) => {
    refs.forEach((ref) => {
      if (!ref) {
        return;
      }

      if (typeof ref === "function") {
        ref(node);
        return;
      }

      ref.current = node;
    });
  };
}

function usePopoverContext() {
  const context = React.useContext(PopoverContext);

  if (!context) {
    throw new Error("Popover components must be used within Popover");
  }

  return context;
}

type PopoverProps = React.PropsWithChildren<{
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}>;

export function Popover({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
}: PopoverProps) {
  const isControlled = open !== undefined;
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const currentOpen = isControlled ? open : internalOpen;
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const contentId = React.useId();

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(nextOpen);
      }

      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange]
  );

  React.useEffect(() => {
    if (!currentOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
        window.requestAnimationFrame(() => triggerRef.current?.focus());
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        window.requestAnimationFrame(() => triggerRef.current?.focus());
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [currentOpen, setOpen]);

  return (
    <PopoverContext.Provider
      value={{ open: currentOpen, setOpen, contentId, triggerRef }}
    >
      <div ref={wrapperRef} className={cn("relative inline-flex", className)}>
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

export function PopoverTrigger({
  children,
}: {
  children: React.ReactElement<any>;
}) {
  const { contentId, open, setOpen, triggerRef } = usePopoverContext();
  const childRef = (children.props as { ref?: React.Ref<HTMLElement> }).ref;

  return React.cloneElement(children, {
    "aria-expanded": open,
    "aria-haspopup": "dialog",
    "aria-controls": contentId,
    ref: composeRefs(triggerRef, childRef),
    onClick: (event: React.MouseEvent) => {
      children.props.onClick?.(event);
      if (!event.defaultPrevented) {
        setOpen(!open);
      }
    },
  });
}

type PopoverContentProps = React.HTMLAttributes<HTMLDivElement> & {
  align?: "start" | "end" | "center";
};

export function PopoverContent({
  align = "center",
  className,
  style,
  ...props
}: PopoverContentProps) {
  const { contentId, open } = usePopoverContext();

  if (!open) {
    return null;
  }

  const positionStyle: React.CSSProperties =
    align === "start"
      ? { insetInlineStart: 0 }
      : align === "end"
        ? { insetInlineEnd: 0 }
        : { left: "50%", transform: "translateX(-50%)" };

  return (
    <div
      id={props.id ?? contentId}
      className={cn(
        "absolute top-full z-50 mt-2 min-w-56 rounded-xl border border-border-subtle bg-surface p-4 shadow-card",
        className
      )}
      style={{ ...positionStyle, ...style }}
      {...props}
    />
  );
}
