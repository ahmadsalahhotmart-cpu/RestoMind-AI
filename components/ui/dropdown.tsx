"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

type DropdownMenuContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  contentId: string;
  contentRef: React.RefObject<HTMLDivElement | null>;
  focusOnOpenRef: React.RefObject<"first" | "last">;
  triggerRef: React.RefObject<HTMLElement | null>;
};

const DropdownMenuContext =
  React.createContext<DropdownMenuContextValue | null>(null);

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

function getEnabledMenuItems(container: HTMLElement | null) {
  return Array.from(
    container?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? []
  ).filter((item) => !item.disabled);
}

function focusMenuItem(
  container: HTMLElement | null,
  target: "first" | "last" | "next" | "previous",
  currentItem?: HTMLElement
) {
  const items = getEnabledMenuItems(container);

  if (items.length === 0) {
    return;
  }

  if (target === "first") {
    items[0].focus();
    return;
  }

  if (target === "last") {
    items[items.length - 1].focus();
    return;
  }

  const currentIndex = currentItem ? items.indexOf(currentItem as HTMLButtonElement) : -1;
  const nextIndex =
    target === "next"
      ? (currentIndex + 1) % items.length
      : (currentIndex - 1 + items.length) % items.length;

  items[nextIndex].focus();
}

function useDropdownMenuContext() {
  const context = React.useContext(DropdownMenuContext);

  if (!context) {
    throw new Error("Dropdown components must be used within DropdownMenu");
  }

  return context;
}

type DropdownMenuProps = React.PropsWithChildren<{
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}>;

export function DropdownMenu({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
}: DropdownMenuProps) {
  const isControlled = open !== undefined;
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const currentOpen = isControlled ? open : internalOpen;
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const focusOnOpenRef = React.useRef<"first" | "last">("first");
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

    window.requestAnimationFrame(() => {
      focusMenuItem(contentRef.current, focusOnOpenRef.current);
    });

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [currentOpen, setOpen]);

  return (
    <DropdownMenuContext.Provider
      value={{
        open: currentOpen,
        setOpen,
        contentId,
        contentRef,
        focusOnOpenRef,
        triggerRef,
      }}
    >
      <div ref={wrapperRef} className={cn("relative inline-flex", className)}>
        {children}
      </div>
    </DropdownMenuContext.Provider>
  );
}

type DropdownMenuTriggerProps = {
  children: React.ReactElement<any>;
};

export function DropdownMenuTrigger({ children }: DropdownMenuTriggerProps) {
  const { contentId, contentRef, focusOnOpenRef, open, setOpen, triggerRef } =
    useDropdownMenuContext();
  const childRef = (children.props as { ref?: React.Ref<HTMLElement> }).ref;

  return React.cloneElement(children, {
    "aria-expanded": open,
    "aria-haspopup": "menu",
    "aria-controls": contentId,
    ref: composeRefs(triggerRef, childRef),
    onClick: (event: React.MouseEvent) => {
      children.props.onClick?.(event);
      if (!event.defaultPrevented) {
        focusOnOpenRef.current = "first";
        setOpen(!open);
      }
    },
    onKeyDown: (event: React.KeyboardEvent) => {
      children.props.onKeyDown?.(event);

      if (event.defaultPrevented) {
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusOnOpenRef.current = "first";
        setOpen(true);

        if (open) {
          focusMenuItem(contentRef.current, "first");
        }
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        focusOnOpenRef.current = "last";
        setOpen(true);

        if (open) {
          focusMenuItem(contentRef.current, "last");
        }
      }
    },
  });
}

type DropdownMenuContentProps = React.HTMLAttributes<HTMLDivElement> & {
  align?: "start" | "end";
};

export function DropdownMenuContent({
  align = "start",
  className,
  onKeyDown,
  ...props
}: DropdownMenuContentProps) {
  const { contentId, contentRef, open, setOpen, triggerRef } =
    useDropdownMenuContext();

  if (!open) {
    return null;
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);

    if (event.defaultPrevented) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusMenuItem(contentRef.current, "next", document.activeElement as HTMLElement);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      focusMenuItem(contentRef.current, "previous", document.activeElement as HTMLElement);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      focusMenuItem(contentRef.current, "first");
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      focusMenuItem(contentRef.current, "last");
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  return (
    <div
      id={props.id ?? contentId}
      ref={contentRef}
      role="menu"
      className={cn(
        "absolute top-full z-50 mt-2 min-w-48 rounded-xl border border-border-subtle bg-surface p-1 shadow-card",
        className
      )}
      style={
        align === "end" ? { insetInlineEnd: 0 } : { insetInlineStart: 0 }
      }
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

type DropdownMenuItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  inset?: boolean;
};

export function DropdownMenuItem({
  className,
  inset = false,
  onClick,
  type = "button",
  ...props
}: DropdownMenuItemProps) {
  const { setOpen } = useDropdownMenuContext();

  return (
    <button
      role="menuitem"
      type={type}
      tabIndex={-1}
      className={cn(
        "flex w-full items-center rounded-lg px-3 py-2 text-body-small text-text-primary transition-colors duration-fast hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        inset && "ps-8",
        className
      )}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setOpen(false);
        }
      }}
    />
  );
}

export function DropdownMenuLabel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "px-3 py-2 text-caption font-medium uppercase tracking-[0.08em] text-text-muted",
        className
      )}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("my-1 h-px bg-border-subtle", className)}
      {...props}
    />
  );
}
