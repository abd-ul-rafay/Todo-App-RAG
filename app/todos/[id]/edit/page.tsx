"use client";

import { useParams, useRouter } from "next/navigation";

import Todo from "@/types/todo";
import TodoForm from "@/components/todo/TodoForm";
import { useTodos } from "@/context/TodosContext";
import NotFound from "@/components/common/NotFound";

export default function EditTodo() {
  const router = useRouter();
  const { loading, editTodo, findTodoById } = useTodos();
  const { id } = useParams() as { id: string };
  const todo = findTodoById(id);

  const handleSubmit = (data: Todo) => {
    editTodo(id, data);
    router.push("/");
  };

  if (!loading && !todo) {
    return <NotFound label="Todo" />;
  }

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <h1 className="text-xl font-semibold">Edit Todo</h1>
      <TodoForm defaultValues={todo} onSubmit={handleSubmit} isEditing />
    </main>
  );
}
