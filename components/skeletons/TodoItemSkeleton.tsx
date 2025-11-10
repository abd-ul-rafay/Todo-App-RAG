"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const TodoItemSkeleton = () => {
  return (
    <Card className="animate-pulse">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-5 rounded-full" />
            <Skeleton className="h-4 w-32 rounded" />
          </div>
          <Skeleton className="h-3 w-12 rounded" />
        </div>
      </CardHeader>

      <CardContent>
        <Skeleton className="h-4 w-full rounded mb-2" />
        <Skeleton className="h-4 w-3/4 rounded" />
        <div className="mt-2 flex gap-2">
          <Skeleton className="h-6 w-16 rounded" />
          <Skeleton className="h-6 w-16 rounded" />
        </div>
      </CardContent>
    </Card>
  );
};

export default TodoItemSkeleton;
