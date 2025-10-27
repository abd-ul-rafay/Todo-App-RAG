"use client";

import { useParams, useRouter } from "next/navigation";

import Todo from "@/types/todo";
import NotFound from "@/components/NotFound";
import TodoForm from "@/components/TodoForm";
import { useTodos } from "@/context/TodosContext";

export default function EditTodo() {
  const router = useRouter();
  const { editTodo, findTodoById } = useTodos();
  const { id } = useParams() as { id: string };
  const todo = findTodoById(id);

  if (!todo) {
    return <NotFound label="Todo" />;
  }

  const handleSubmit = (data: Todo) => {
    editTodo(id, data);
    router.push("/");
  };

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <h1 className="text-xl font-semibold">Edit Todo</h1>
      <TodoForm defaultValues={todo} onSubmit={handleSubmit} />
    </main>
  );
}
