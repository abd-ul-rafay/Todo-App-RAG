"use client";

import { createContext, useContext } from "react";

import Todo from "@/types/todo";
import useSupabaseTodos from "@/hooks/useSupabaseTodos";

type TodosContextType = {
  todos: Todo[];
  addTodo: (todo: Todo) => void;
  editTodo: (id: string, updatedData: Todo) => Promise<void>;
  deleteTodo: (id: string) => void;
  findTodoById: (id: string) => Todo | undefined;
  loading: boolean;
};

const TodosContext = createContext<TodosContextType | null>(null);

export const TodosProvider = ({ children }: { children: React.ReactNode }) => {
  const { todos, addTodo, editTodo, deleteTodo, findTodoById, loading } =
    useSupabaseTodos();

  return (
    <TodosContext.Provider
      value={{ todos, addTodo, editTodo, deleteTodo, findTodoById, loading }}
    >
      {children}
    </TodosContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodosContext);
  if (!context) throw new Error("useTodos must be used within TodosProvider");
  return context;
};
