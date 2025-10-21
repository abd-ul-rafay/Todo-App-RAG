"use client";

import TodoItem from "@/components/TodoItem";
import { todos } from "@/lib/todos";

export default function TodosList() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">
        Your Todos
      </h2>

      <div className="grid gap-4">
        {todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </section>
  );
}
