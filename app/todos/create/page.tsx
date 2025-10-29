"use client";

import { useRouter } from "next/navigation";

import Todo from "@/types/todo";
import TodoForm from "@/components/todo/TodoForm";
import { useTodos } from "@/context/TodosContext";

export default function CreateTodo() {
  const router = useRouter();
  const { addTodo } = useTodos();

  const handleCreateTodo = async (data: Partial<Todo>) => {
    await addTodo(data);
    router.push("/");
  };

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <h1 className="text-xl font-semibold mb-4">Create New Todo</h1>
      <TodoForm onSubmit={handleCreateTodo} />
    </main>
  );
}
