"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/db/supabase";
import { useAuth } from "@/context/AuthContext";
import Todo from "@/types/todo";
import { v4 as uuidv4 } from "uuid";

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
      const { data, error } = await supabase
        .from("todos")
        .select("*")
        .eq("user_id", user.id)
        .order("createdAt", { ascending: false });

      if (error) {
        console.error("Error fetching todos:", error);
        setLoading(false);
        return;
      }

      setTodosList(data as Todo[]);
      setLoading(false);
    };

    fetchTodos();
  }, [user]);

  const addTodo = async (todo: Todo) => {
    if (!user) return;
    const newTodo = { ...todo, id: todo.id || uuidv4(), user_id: user.id };

    const { error } = await supabase.from("todos").insert(newTodo);

    if (error) {
      console.error("Error adding todo:", error);
      return;
    }

    setTodosList((prev) => [newTodo, ...prev]);
  };

  const editTodo = async (id: string, updatedData: Todo) => {
    const { error } = await supabase
      .from("todos")
      .update(updatedData)
      .eq("id", id);

    if (error) {
      console.error("Error updating todo:", error);
      return;
    }

    setTodosList((prev) => prev.map((t) => (t.id === id ? updatedData : t)));
  };

  const deleteTodo = async (id: string) => {
    const { error } = await supabase.from("todos").delete().eq("id", id);

    if (error) {
      console.error("Error deleting todo:", error);
      return;
    }

    setTodosList((prev) => prev.filter((t) => t.id !== id));
  };

  const findTodoById = (id: string) => {
    return todosList.find((t) => t.id === id);
  };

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
