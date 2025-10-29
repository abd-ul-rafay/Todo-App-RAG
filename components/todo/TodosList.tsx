"use client";

import { useTodos } from "@/context/TodosContext";
import Loading from "@/components/common/Loading";
import TodoItem from "@/components/todo/TodoItem";

export default function TodosList() {
  const { todos, loading } = useTodos();

  if (loading) {
    return <Loading message="Loading todos..." />;
  }

  return (
    <section>
      <div className="grid gap-4 mb-8">
        {todos.length === 0 ? (
          <p className="text-center mt-8">
            Seems lonely in here, what are you up to?
          </p>
        ) : (
          todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>
    </section>
  );
}
