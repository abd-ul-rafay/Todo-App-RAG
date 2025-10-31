"use client";

import React from "react";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

interface ILoadingProps {
  message?: string;
  className?: string;
}

export default function Loading({
  message = "Loading...",
  className,
}: ILoadingProps) {
  return (
    <div
      className={cn(
        "flex justify-center items-center mt-16 text-muted-foreground",
        className
      )}
    >
      <Loader2 className="w-6 h-6 animate-spin" />
      <p className="ml-2">{message}</p>
    </div>
  );
}
