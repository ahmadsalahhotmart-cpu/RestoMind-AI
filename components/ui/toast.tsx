"use client";

import * as React from "react";
import { X } from "lucide-react";

import { cn } from "@/lib/utils/cn";

export type ToastVariant = "default" | "success" | "warning" | "danger" | "ai";

export type ToastInput = {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  duration?: number;
  variant?: ToastVariant;
};

export type ToastRecord = ToastInput & {
  id: string;
};

export type ToastContextValue = {
  toasts: ToastRecord[];
  toast: (toast: ToastInput) => string;
  dismiss: (id: string) => void;
};

export const ToastContext = React.createContext<ToastContextValue | undefined>(
  undefined
);

function getToastId() {
  return Math.random().toString(36).slice(2, 10);
}

export function ToastProvider({ children }: React.PropsWithChildren) {
  const [toasts, setToasts] = React.useState<ToastRecord[]>([]);
  const timersRef = React.useRef<Map<string, number>>(new Map());

  const dismiss = React.useCallback((id: string) => {
    const timeoutId = timersRef.current.get(id);

    if (timeoutId) {
      window.clearTimeout(timeoutId);
      timersRef.current.delete(id);
    }

    setToasts((currentToasts) =>
      currentToasts.filter((toastItem) => toastItem.id !== id)
    );
  }, []);

  const toast = React.useCallback(
    ({ duration = 4000, variant = "default", ...input }: ToastInput) => {
      const id = getToastId();
      const nextToast: ToastRecord = { id, duration, variant, ...input };

      setToasts((currentToasts) => [...currentToasts, nextToast]);

      if (duration > 0) {
        const timeoutId = window.setTimeout(() => {
          dismiss(id);
        }, duration);

        timersRef.current.set(id, timeoutId);
      }

      return id;
    },
    [dismiss]
  );

  React.useEffect(() => {
    return () => {
      for (const timeoutId of timersRef.current.values()) {
        window.clearTimeout(timeoutId);
      }
      timersRef.current.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss }}>
      {children}
      <ToastViewport />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = React.useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}

function toastVariantClasses(variant: ToastVariant) {
  switch (variant) {
    case "success":
      return "border-accent-success/30 bg-accent-success-soft";
    case "warning":
      return "border-accent-warning/30 bg-accent-warning-soft";
    case "danger":
      return "border-accent-danger/30 bg-accent-danger-soft";
    case "ai":
      return "border-accent-ai/30 bg-accent-ai-soft";
    default:
      return "border-border-subtle bg-surface";
  }
}

export function ToastViewport() {
  const context = React.useContext(ToastContext);

  if (!context || context.toasts.length === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex justify-center px-4 sm:bottom-6 sm:justify-end sm:px-6">
      <div className="flex w-full max-w-sm flex-col gap-3">
        {context.toasts.map((toastItem) => (
          <div
            key={toastItem.id}
            className={cn(
              "pointer-events-auto rounded-xl border p-4 shadow-card",
              toastVariantClasses(toastItem.variant ?? "default")
            )}
          >
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1 space-y-1">
                {toastItem.title ? (
                  <p className="text-body font-medium text-text-primary">
                    {toastItem.title}
                  </p>
                ) : null}

                {toastItem.description ? (
                  <p className="text-body-small text-text-secondary">
                    {toastItem.description}
                  </p>
                ) : null}

                {toastItem.action ? (
                  <div className="pt-2">{toastItem.action}</div>
                ) : null}
              </div>

              <button
                type="button"
                aria-label="Dismiss toast"
                onClick={() => context.dismiss(toastItem.id)}
                className="rounded-lg p-1 text-text-secondary transition-colors duration-fast hover:bg-surface hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
