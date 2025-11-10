"use client";

import { useRouter } from "next/navigation";

import Todo from "@/types/todo";
import { useTodos } from "@/hooks/uesTodos";
import { useAuth } from "@/context/AuthContext";
import Loading from "@/components/common/Loading";
import TodoForm from "@/components/todo/TodoForm";

interface IEditHandlerProps {
  todo: Todo;
}

const EditHandler = ({ todo }: IEditHandlerProps) => {
  const router = useRouter();
  const { user } = useAuth();
  const { editTodo } = useTodos();

  const handleSubmit = async (data: Partial<Todo>) => {
    await editTodo.mutateAsync(data);
    router.push("/");
  };

  if (!user) {
    return <Loading type="editTodo" />;
  }

  return (
    <>
      <h1 className="text-xl font-semibold">Edit Todo</h1>
      <TodoForm defaultValues={todo} onSubmit={handleSubmit} isEditing />
    </>
  );
};

export default EditHandler;
