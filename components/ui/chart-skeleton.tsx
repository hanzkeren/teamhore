import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function ChartSkeleton(props: { height?: number }) {
  const h = props.height ?? 350;
  return (
    <div className="w-full" style={{ height: h }}>
      <div className="h-full w-full rounded-lg border bg-card p-3">
        <div className="h-6 w-40 mb-3">
          <Skeleton className="h-6 w-40" />
        </div>
        <Skeleton className="h-[calc(100%-1.5rem)] w-full" />
      </div>
    </div>
  );
}

