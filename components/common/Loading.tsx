"use client";

import React from "react";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import ProfileSkeleton from "@/components/skeletons/ProfileSkeleton";
import EditTodoSkeleton from "@/components/skeletons/EditTodoSkeleton";
import TodoItemSkeleton from "@/components/skeletons/TodoItemSkeleton";
import CreateTodoSkeleton from "@/components/skeletons/CreateTodoSkeleton";
import EditProfileSkeleton from "@/components/skeletons/EditProfileSkeleton";

type SkeletonType =
  | "todo"
  | "profile"
  | "profileEdit"
  | "createTodo"
  | "editTodo";

interface ILoadingProps {
  type?: SkeletonType;
  message?: string;
  className?: string;
}

export default function Loading({
  type,
  message = "Loading...",
  className,
}: ILoadingProps) {
  const renderSkeleton = () => {
    switch (type) {
      case "todo":
        return (
          <div className="space-y-4">
            {[...Array(3)].map((_, idx) => (
              <TodoItemSkeleton key={idx} />
            ))}
          </div>
        );

      case "profile":
        return <ProfileSkeleton />;

      case "profileEdit":
        return <EditProfileSkeleton />;

      case "createTodo":
        return <CreateTodoSkeleton />;

      case "editTodo":
        return <EditTodoSkeleton />;

      default:
        return (
          <div
            className={cn(
              "flex justify-center items-center mt-16 text-muted-foreground"
            )}
          >
            <Loader2 className="w-6 h-6 animate-spin" />
            <p className="ml-2">{message}</p>
          </div>
        );
    }
  };

  return <div className={cn("w-full", className)}>{renderSkeleton()}</div>;
}
