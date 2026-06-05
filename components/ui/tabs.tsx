"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

type TabsContextValue = {
  value: string;
  setValue: (value: string) => void;
  getTabId: (value: string) => string;
  getPanelId: (value: string) => string;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = React.useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs components must be used within Tabs");
  }

  return context;
}

type TabsProps = React.HTMLAttributes<HTMLDivElement> & {
  value?: string;
  defaultValue: string;
  onValueChange?: (value: string) => void;
};

export function Tabs({
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: TabsProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const currentValue = isControlled ? value : internalValue;
  const baseId = React.useId();

  const setValue = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  };

  const getTabId = (nextValue: string) => `${baseId}-tab-${nextValue}`;
  const getPanelId = (nextValue: string) => `${baseId}-panel-${nextValue}`;

  return (
    <TabsContext.Provider
      value={{ value: currentValue, setValue, getTabId, getPanelId }}
    >
      <div className={cn("space-y-4", className)} {...props} />
    </TabsContext.Provider>
  );
}

export function TabsList({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex rounded-xl border border-border-subtle bg-surface p-1 shadow-soft",
        className
      )}
      {...props}
    />
  );
}

type TabsTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  value: string;
};

export function TabsTrigger({
  value,
  className,
  onClick,
  onKeyDown,
  type = "button",
  ...props
}: TabsTriggerProps) {
  const context = useTabsContext();
  const active = context.value === value;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);

    if (event.defaultPrevented) {
      return;
    }

    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      return;
    }

    const tabList = event.currentTarget.closest('[role="tablist"]');
    const tabs = Array.from(
      tabList?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? []
    ).filter((tab) => !tab.disabled);
    const currentIndex = tabs.indexOf(event.currentTarget);

    if (currentIndex === -1) {
      return;
    }

    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? tabs.length - 1
          : event.key === "ArrowRight"
            ? (currentIndex + 1) % tabs.length
            : (currentIndex - 1 + tabs.length) % tabs.length;
    const nextTab = tabs[nextIndex];

    event.preventDefault();
    nextTab.focus();
    nextTab.click();
  };

  return (
    <button
      id={props.id ?? context.getTabId(value)}
      role="tab"
      type={type}
      aria-selected={active}
      aria-controls={context.getPanelId(value)}
      data-state={active ? "active" : "inactive"}
      tabIndex={active ? 0 : -1}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          context.setValue(value);
        }
      }}
      onKeyDown={handleKeyDown}
      className={cn(
        "rounded-lg px-4 py-2 text-body-small font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        active
          ? "bg-primary text-text-inverse"
          : "text-text-secondary hover:bg-surface-soft hover:text-text-primary",
        className
      )}
      {...props}
    />
  );
}

type TabsContentProps = React.HTMLAttributes<HTMLDivElement> & {
  value: string;
};

export function TabsContent({
  value,
  className,
  tabIndex = 0,
  ...props
}: TabsContentProps) {
  const context = useTabsContext();

  if (context.value !== value) {
    return null;
  }

  return (
    <div
      id={props.id ?? context.getPanelId(value)}
      role="tabpanel"
      aria-labelledby={context.getTabId(value)}
      tabIndex={tabIndex}
      className={cn("outline-none", className)}
      {...props}
    />
  );
}
