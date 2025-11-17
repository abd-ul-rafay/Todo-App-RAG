"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const ProfileSkeleton = () => {
  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <Skeleton className="h-8 w-48 rounded mb-4" />
      <Card className="animate-pulse border border-white/10 shadow-md">
        <CardContent className="space-y-3">
          <Skeleton className="h-5 w-3/4 rounded" />
          <Skeleton className="h-5 w-5/6 rounded" />
          <Skeleton className="h-5 w-1/2 rounded" />
        </CardContent>

        <CardFooter className="pt-4 flex-col sm:flex-row gap-2">
          <Skeleton className="h-10 w-full sm:w-auto grow rounded" />
          <Skeleton className="h-10 w-full sm:w-auto grow rounded" />
        </CardFooter>
      </Card>
    </main>
  );
};

export default ProfileSkeleton;
