"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import Todo from "@/types/todo";
import { useAuth } from "@/context/AuthContext";
import TodoForm from "@/components/todo/TodoForm";
import { useTodos } from "@/context/TodosContext";
import Loading from "@/components/common/Loading";

export default function CreateTodo() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { addTodo } = useTodos();

  const handleCreateTodo = async (data: Todo) => {
    await addTodo(data);
    router.push("/");
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, loading]);

  if (loading || !user) {
    return <Loading message="Authenticating..." />;
  }

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <h1 className="text-xl font-semibold mb-4">Create New Todo</h1>
      <TodoForm onSubmit={handleCreateTodo} />
    </main>
  );
}
