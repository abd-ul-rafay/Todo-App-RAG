"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Edit, Loader2, Trash2 } from "lucide-react";

import { useTodos } from "@/hooks/uesTodos";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogTitle,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";

interface ITodoActionsProps {
  todoId: string;
  completed: boolean;
}

export default function TodoActions({ todoId, completed }: ITodoActionsProps) {
  const router = useRouter();
  const { deleteTodo } = useTodos();
  const [modelOpen, setModelOpen] = useState(false);

  const handleEdit = () => {
    router.push(`/todos/${todoId}/edit`);
  };

  const handleDelete = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    await deleteTodo.mutateAsync(todoId);
    setModelOpen(false);
  };

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="outline"
        disabled={completed}
        onClick={handleEdit}
      >
        <Edit className="w-4 h-4 mr-1" /> Edit
      </Button>

      <AlertDialog open={modelOpen} onOpenChange={setModelOpen}>
        <AlertDialogTrigger asChild>
          <Button size="sm" variant="destructive">
            <Trash2 className="w-4 h-4 mr-1" /> Delete
          </Button>
        </AlertDialogTrigger>

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Todo?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. Are you sure you want to delete this
              todo?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={deleteTodo.isPending}
              onClick={handleDelete}
            >
              {deleteTodo.isPending && (
                <Loader2 className="w-4 h-4 animate-spin" />
              )}
              Yes, delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
