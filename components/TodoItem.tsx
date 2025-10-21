import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Todo from "@/types/todo";
import TodoActions from "@/components/TodoActions";
import { cn } from "@/lib/utils";

interface ITodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: ITodoItemProps) {
  return (
    <Card className={"hover:bg-white/5 transition"}>
      <CardHeader>
        <CardTitle
          className={cn(
            "flex items-center justify-between",
            todo.isDone && "line-through"
          )}
        >
          {todo.title}
          <p className="text-xs text-white/60 mb-2">
            {new Date(todo.date!).toLocaleDateString()}
          </p>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {todo.description && (
          <p className="text-sm text-white/60">{todo.description}</p>
        )}
        <div className="mt-2">
          <TodoActions todoId={todo.id!} />
        </div>
      </CardContent>
    </Card>
  );
}
