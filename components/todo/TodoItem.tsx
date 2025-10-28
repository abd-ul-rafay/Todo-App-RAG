"use client";

import moment from "moment";
import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";

import Todo from "@/types/todo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useTodos } from "@/context/TodosContext";
import TodoActions from "@/components/todo/TodoActions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ITodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: ITodoItemProps) {
  const { editTodo } = useTodos();
  const [editLoading, setEditLoading] = useState(false);

  const toggleCompleted = async () => {
    setEditLoading(true);
    await editTodo(todo.id!, { ...todo, completed: !todo.completed });
    setEditLoading(false);
  };

  return (
    <Card className="hover:bg-white/5 transition">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div
            className={cn(
              "flex items-center gap-2",
              todo.completed && "opacity-70"
            )}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCompleted}
              isLoading={editLoading}
              className="h-auto w-auto p-0 cursor-pointer"
              aria-label={todo.completed ? "Mark as undone" : "Mark as done"}
            >
              {!editLoading &&
                (todo.completed ? (
                  <CheckCircle2 className="text-green-500" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground" />
                ))}
            </Button>

            <CardTitle
              className={cn(
                "text-base font-medium transition-colors",
                todo.completed && "line-through text-muted-foreground"
              )}
            >
              {todo.title}
            </CardTitle>
          </div>

          <p className="text-xs text-white/60">
            {moment(todo.createdAt).fromNow()}
          </p>
        </div>
      </CardHeader>

      <CardContent>
        {todo.description && (
          <p
            className={cn(
              "text-sm text-white/60",
              todo.completed && "line-through text-white/40"
            )}
          >
            {todo.description}
          </p>
        )}
        <div className="mt-2">
          <TodoActions todoId={todo.id!} completed={todo.completed!} />
        </div>
      </CardContent>
    </Card>
  );
}
