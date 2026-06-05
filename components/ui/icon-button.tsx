import * as React from "react";
import type { LucideIcon } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

type IconButtonProps = Omit<ButtonProps, "children"> & {
  icon: LucideIcon;
  label: string;
};

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, icon: Icon, label, size = "icon", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        size={size}
        aria-label={label}
        title={label}
        className={cn("shrink-0", className)}
        {...props}
      >
        <Icon className="h-5 w-5" />
      </Button>
    );
  }
);

IconButton.displayName = "IconButton";
