"use client";

import TodoItem from "@/components/TodoItem";
import { useAuth } from "@/context/AuthContext";
import { useTodos } from "@/context/TodosContext";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function TodosList() {
  const { user } = useAuth();
  const { todos, loading } = useTodos();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/auth");
    }
  }, [user, router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-16">
        <Loader2 className="w-6 h-6 animate-spin text-white/70" />
        <p className="ml-2 text-white/70">Loading todos...</p>
      </div>
    );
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
