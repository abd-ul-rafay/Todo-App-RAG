import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Todo from "@/types/todo";
import TodoActions from "@/components/TodoActions";

interface ITodoItemProps {
  todo: Todo;
};

export default function TodoItem({ todo }: ITodoItemProps) {
  return (
    <Card className={"hover:bg-white/5 transition"}>
      <CardHeader>
        <CardTitle className={todo.isDone ? "line-through" : ""}>
          {todo.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {todo.description && (
          <p className="text-sm text-white/60">{todo.description}</p>
        )}
        <p className="text-xs text-white/60 mb-2">
          {new Date(todo.date).toLocaleDateString()}
        </p>
        <TodoActions todoId={todo.id} />
      </CardContent>
    </Card>
  );
}
