"use client";

import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";

interface ITodoActionsProps {
  todoId: string;
}

export default function TodoActions({ todoId }: ITodoActionsProps) {
  const handleEdit = () => {
    console.log("Edit", todoId);
  };

  const handleDelete = () => {
    console.log("Delete", todoId);
  };

  return (
    <div className="flex gap-2">
      <Button size="sm" variant="outline" onClick={handleEdit}>
        <Edit className="w-4 h-4 mr-1" /> Edit
      </Button>
      <Button size="sm" variant="destructive" onClick={handleDelete}>
        <Trash2 className="w-4 h-4 mr-1" /> Delete
      </Button>
    </div>
  );
}
