"use client";

import { Skeleton } from "@/components/ui/skeleton";

const CreateTodoSkeleton = () => {
  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <Skeleton className="h-8 w-48 rounded mb-4" />
      <div className="space-y-4">
        <Skeleton className="h-10 w-full rounded" />
        <Skeleton className="h-24 w-full rounded" />
        <Skeleton className="h-10 w-32 rounded" />
      </div>
    </main>
  );
};

export default CreateTodoSkeleton;
