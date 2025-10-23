"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Todo from "@/types/todo";
import TodoActions from "@/components/TodoActions";
import { cn } from "@/lib/utils";
import { CheckCircle2, Circle } from "lucide-react";
import { useTodos } from "@/context/TodosContext";
import { Button } from "@/components/ui/button";

interface ITodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: ITodoItemProps) {
  const { editTodo } = useTodos();

  const toggleDone = () => {
    editTodo(todo.id!, { ...todo, completed: !todo.completed });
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
              onClick={toggleDone}
              className="h-auto w-auto p-0 hover:bg-transparent focus-visible:ring-0"
              aria-label={todo.completed ? "Mark as undone" : "Mark as done"}
            >
              {todo.completed ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground" />
              )}
            </Button>

            <CardTitle
              className={cn(
                "text-base font-medium",
                todo.completed && "line-through text-muted-foreground"
              )}
            >
              {todo.title}
            </CardTitle>
          </div>

          <p className="text-xs text-white/60">
            {new Date(todo.createdAt!).toLocaleString()}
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
