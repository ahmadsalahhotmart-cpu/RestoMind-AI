import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  meta?: ReactNode;
  className?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  meta,
  className,
}: PageHeaderProps) {
  const accessory = actions ?? meta;

  return (
    <section
      className={cn(
        "space-y-2 rounded-xl border border-border-subtle bg-surface p-6 shadow-card",
        className
      )}
    >
      {eyebrow ? (
        <p className="text-body-small font-medium text-text-secondary">
          {eyebrow}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <h1 className="text-h1 font-semibold text-text-primary">{title}</h1>
          {description ? (
            <p className="max-w-3xl text-body text-text-secondary">
              {description}
            </p>
          ) : null}
        </div>

        {accessory ? <div>{accessory}</div> : null}
      </div>
    </section>
  );
}
