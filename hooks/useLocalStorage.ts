import { useEffect, useState } from "react";
import Todo from "@/types/todo";

const useLocalStorage = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isClient, setIsClient] = useState(false);

  // Initialize from localStorage only on client side
  useEffect(() => {
    setIsClient(true);
    try {
      const stored = localStorage.getItem("todos");
      if (stored) {
        setTodos(JSON.parse(stored));
      }
    } catch {
      // Handle parsing errors gracefully
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      try {
        localStorage.setItem("todos", JSON.stringify(todos));
      } catch {}
    }
  }, [todos, isClient]);

  const addTodo = (todo: Todo) => {
    setTodos((prev) => [todo, ...prev]);
  };

  const editTodo = (id: string, updatedData: Todo) => {
    setTodos((prev) => {
      console.log("helllllllo");
      const updated = prev.map((todo) => (todo.id === id ? updatedData : todo));
      return updated;
    });
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const findTodoById = (id: string) => {
    return todos.find((todo) => todo.id === id);
  };  

  return { todos, addTodo, editTodo, deleteTodo, findTodoById };
};

export default useLocalStorage;
