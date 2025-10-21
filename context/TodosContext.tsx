"use client";

import { createContext, useContext } from "react";
import useLocalStorage from "@/hooks/useLocalStorage";
import type { TodoData } from "@/lib/validation";

type TodosContextType = {
  todos: TodoData[];
  addTodo: (todo: TodoData) => void;
  editTodo: (id: string, updatedData: TodoData) => void;
  deleteTodo: (id: string) => void;
};

const TodosContext = createContext<TodosContextType | null>(null);

export const TodosProvider = ({ children }: { children: React.ReactNode }) => {
  const { todos, addTodo, editTodo, deleteTodo } = useLocalStorage();

  return (
    <TodosContext.Provider value={{ todos, addTodo, editTodo, deleteTodo }}>
      {children}
    </TodosContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodosContext);
  if (!context) throw new Error("useTodos must be used within TodosProvider");
  return context;
};
