import { useEffect, useState } from "react";
import Todo from "@/types/todo";

const useLocalStorage = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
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
    } catch {}
  }, [todos]);

  const addTodo = (todo: Todo) => {
    setTodos((prev) => [todo, ...prev]);
  };

  const editTodo = (id: string, updatedData: Todo) => {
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
