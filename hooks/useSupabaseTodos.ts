"use client";

import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Todo from "@/types/todo";
import { useAuth } from "@/context/AuthContext";

const useSupabaseTodos = () => {
  const { user } = useAuth();
  const [todosList, setTodosList] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setTodosList([]);
      setLoading(false);
      return;
    }

    const fetchTodos = async () => {
      const res = await fetch(`/api/todos?createdBy=${user.id}`);
      const { data } = await res.json();
      setTodosList(data);
      setLoading(false);
    };

    fetchTodos();
  }, [user]);

  const addTodo = async (todo: Todo) => {
    if (!user) return;
    const newTodo = { ...todo, id: todo.id || uuidv4(), createdBy: user.id };
    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo),
    });
    setTodosList((prev) => [newTodo, ...prev]);
  };

  const editTodo = async (id: string, updatedData: Todo) => {
    if (!user) return;
    await fetch("/api/todos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...updatedData, updatedBy: user.id }),
    });
    setTodosList((prev) => prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t)));
  };

  const deleteTodo = async (id: string) => {
    if (!user) return;
    await fetch("/api/todos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, deletedBy: user.id }),
    });
    setTodosList((prev) => prev.filter((t) => t.id !== id));
  };

  const findTodoById = (id: string) => todosList.find((t) => t.id === id);

  return {
    todos: todosList,
    addTodo,
    editTodo,
    deleteTodo,
    findTodoById,
    loading,
  };
};

export default useSupabaseTodos;
