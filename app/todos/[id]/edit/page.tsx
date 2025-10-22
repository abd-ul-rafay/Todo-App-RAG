"use client";

import TodoForm from "@/components/TodoForm";
import { useTodos } from "@/context/TodosContext";
import Todo from "@/types/todo";
import { notFound, useParams, useRouter } from "next/navigation";

export default function EditTodo() {
  const router = useRouter();
  const { editTodo, findTodoById } = useTodos();
  const { id } = useParams() as { id: string };
  const todo = findTodoById(id);

  if (!todo) {
    notFound();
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
