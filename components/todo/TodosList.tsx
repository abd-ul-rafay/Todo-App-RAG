"use client";

import { useTodos } from "@/hooks/uesTodos";
import { useAuth } from "@/context/AuthContext";
import Loading from "@/components/common/Loading";
import TodoItem from "@/components/todo/TodoItem";

export default function TodosList() {
  const { user } = useAuth();
  const {
    todosQuery: { isLoading, data: todos = [] },
  } = useTodos();

  if (!user) {
    return <Loading />;
  }

  if (isLoading) {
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
