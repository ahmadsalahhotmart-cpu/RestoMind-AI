import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

export type StatusBadgeTone =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "ai";

type StatusBadgeProps = {
  label: string;
  tone?: StatusBadgeTone;
  className?: string;
};

function getBadgeVariant(tone: StatusBadgeTone) {
  switch (tone) {
    case "success":
      return "success" as const;
    case "warning":
      return "warning" as const;
    case "danger":
      return "danger" as const;
    case "ai":
      return "ai" as const;
    case "info":
      return "outline" as const;
    default:
      return "secondary" as const;
  }
}

function getDotClassName(tone: StatusBadgeTone) {
  switch (tone) {
    case "success":
      return "bg-accent-success";
    case "warning":
      return "bg-accent-warning";
    case "danger":
      return "bg-accent-danger";
    case "ai":
      return "bg-accent-ai";
    case "info":
      return "bg-primary";
    default:
      return "bg-text-muted";
  }
}

export function StatusBadge({
  label,
  tone = "default",
  className,
}: StatusBadgeProps) {
  return (
    <Badge
      variant={getBadgeVariant(tone)}
      className={cn("gap-1.5 capitalize shadow-soft", className)}
    >
      <span className={cn("h-1.5 w-1.5 rounded-pill", getDotClassName(tone))} />
      {label}
    </Badge>
  );
}
