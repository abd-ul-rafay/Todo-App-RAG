"use client";

import { useRouter } from "next/navigation";

import Todo from "@/types/todo";
import TodoForm from "@/components/todo/TodoForm";
import { useTodos } from "@/context/TodosContext";

interface IEditHandlerProps {
  todo: Todo;
}

const EditHandler = ({ todo }: IEditHandlerProps) => {
  const router = useRouter();
  const { editTodo } = useTodos();

  const handleSubmit = async (data: Partial<Todo>) => {
    await editTodo(data);
    router.push("/");
  };

  return <TodoForm defaultValues={todo} onSubmit={handleSubmit} isEditing />;
};

export default EditHandler;
