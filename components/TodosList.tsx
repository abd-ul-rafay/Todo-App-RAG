"use client";

import TodoItem from "@/components/TodoItem";
import { useTodos } from "@/context/TodosContext";

export default function TodosList() {
  const { todos } = useTodos();

  return (
    <section>
      <div className="grid gap-4 mb-8">
        {todos.length === 0 ? (
          <p className="text-center mt-8">Seems lonely in here, what are you up to?</p>
        ) : (
          todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>
    </section>
  );
}
