"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import Todo from "@/types/todo";
import { useAuth } from "@/context/AuthContext";
import TodoForm from "@/components/todo/TodoForm";
import { useTodos } from "@/context/TodosContext";

export default function CreateTodo() {
  const router = useRouter();
  const { user } = useAuth();
  const { addTodo } = useTodos();

  const handleCreateTodo = (data: Todo) => {
    addTodo(data);
    router.push("/");
  };

  useEffect(() => {
    if (!user) {
      router.push("/auth");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <h1 className="text-xl font-semibold mb-4">Create New Todo</h1>
      <TodoForm onSubmit={handleCreateTodo} />
    </main>
  );
}
