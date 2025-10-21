import { useEffect, useState } from "react";
import type { TodoData } from "@/lib/validation";

const useLocalStorage = () => {
  const [todos, setTodos] = useState<TodoData[]>(() => {
    try {
      const stored = localStorage.getItem("todos");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(todos));
    } catch {
    }
  }, [todos]);

  const addTodo = (todo: TodoData) => {
    setTodos((prev) => [todo, ...prev]);
  };

  const editTodo = (id: string, updatedData: TodoData) => {
    setTodos((prev) => {
      const updated = prev.map((todo) => (todo.id === id ? updatedData : todo));
      return updated;
    });
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return { todos, addTodo, editTodo, deleteTodo };
};

export default useLocalStorage;
