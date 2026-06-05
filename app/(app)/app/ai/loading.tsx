import { Skeleton } from "@/components/ui/skeleton";

export default function AiLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-48 w-full" />
      <div className="grid gap-6 xl:grid-cols-[1.45fr_25rem]">
        <Skeleton className="h-96 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  );
}