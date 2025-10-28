"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";
import { useTodos } from "@/context/TodosContext";
import Loading from "@/components/common/Loading";
import TodoItem from "@/components/todo/TodoItem";

export default function TodosList() {
  const router = useRouter();
  const { user, loading: userLoading } = useAuth();
  const { todos, loading: todosLoading } = useTodos();

  useEffect(() => {
    if (!userLoading && !user) {
      router.push("/auth");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, userLoading]);

  if (userLoading || !user) {
    return <Loading message="Loading user..." />;
  }

  if (todosLoading) {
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
