"use client";

import TodoForm from "@/components/TodoForm";
import { useTodos } from "@/context/TodosContext";
import { useParams } from "next/navigation";

export default function EditTodo() {
  const { id } = useParams() as { id: string };
  const { editTodo, findTodoById } = useTodos();

  const todo = findTodoById(id);

  if (!todo) {
    return (
      <main className="mx-auto mt-8 max-w-2xl px-4">
        <h1 className="text-xl font-semibold">Todo not found</h1>
        <p>The todo you&apos;re looking for doesn&apos;t exist.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <h1 className="text-xl font-semibold">Edit Todo</h1>
      <TodoForm
        defaultValues={todo}
        onSubmit={(data) => {
          console.log('Submitting edit with data:', data);
          editTodo(id, data);
        }}
      />
    </main>
  );
}
