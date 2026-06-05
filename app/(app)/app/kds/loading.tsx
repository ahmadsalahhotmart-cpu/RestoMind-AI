import { Skeleton } from "@/components/ui/skeleton";

export default function KdsLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-24 w-full" />
      <div className="grid gap-6 xl:grid-cols-[1.65fr_24rem]">
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  );
}