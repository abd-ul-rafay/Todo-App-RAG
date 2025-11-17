"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const EditProfileSkeleton = () => {
  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <Skeleton className="h-8 w-48 rounded mb-4" />
      <Card className="animate-pulse border border-white/10 shadow-md">
        <CardContent className="space-y-4">
          <Skeleton className="h-10 w-full rounded" />
          <Skeleton className="h-10 w-full rounded" />
        </CardContent>

        <CardFooter className="pt-2 flex flex-col sm:flex-row justify-end gap-2">
          <Skeleton className="h-10 w-full sm:w-auto rounded" />
          <Skeleton className="h-10 w-full sm:w-auto rounded" />
        </CardFooter>
      </Card>
    </main>
  );
};

export default EditProfileSkeleton;
