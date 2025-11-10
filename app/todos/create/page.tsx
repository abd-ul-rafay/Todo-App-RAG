"use client";

import { useRouter } from "next/navigation";

import Todo from "@/types/todo";
import { useTodos } from "@/hooks/uesTodos";
import { useAuth } from "@/context/AuthContext";
import TodoForm from "@/components/todo/TodoForm";
import Loading from "@/components/common/Loading";

export default function CreateTodo() {
  const router = useRouter();
  const { user } = useAuth();
  const { addTodo } = useTodos();

  const handleCreateTodo = async (data: Partial<Todo>) => {
    await addTodo.mutateAsync(data);
    router.push("/");
  };

  if (!user) {
    return <Loading type="createTodo" />;
  }

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <h1 className="text-xl font-semibold mb-4">Create New Todo</h1>
      <TodoForm onSubmit={handleCreateTodo} />
    </main>
  );
}
