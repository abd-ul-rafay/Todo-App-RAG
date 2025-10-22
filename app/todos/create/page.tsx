"use client";

import TodoForm from "@/components/TodoForm";
import { useTodos } from "@/context/TodosContext";
import Todo from "@/types/todo";
import { useRouter } from "next/navigation";

export default function CreateTodo() {
  const { addTodo } = useTodos();
  const router = useRouter();

  const handleCreateTodo = (data: Todo) => {
    addTodo(data);
    router.push("/");
  };

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <h1 className="text-xl font-semibold mb-4">Create New Todo</h1>
      <TodoForm onSubmit={handleCreateTodo} />
    </main>
  );
}
