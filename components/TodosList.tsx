"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import Loading from "@/components/Loading";
import TodoItem from "@/components/TodoItem";
import { useAuth } from "@/context/AuthContext";
import { useTodos } from "@/context/TodosContext";

export default function TodosList() {
  const { user } = useAuth();
  const { todos, loading } = useTodos();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/auth");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);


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
