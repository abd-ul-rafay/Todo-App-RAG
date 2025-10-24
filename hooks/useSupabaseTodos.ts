"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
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

    // Check if Supabase environment variables are available
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.warn("Supabase environment variables are not configured. Todos will not be loaded.");
      setLoading(false);
      return;
    }

    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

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
    
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.error("Supabase environment variables are not configured.");
      return;
    }
    
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
    const newTodo = { ...todo, id: todo.id || uuidv4(), user_id: user.id };

    const { error } = await supabase.from("todos").insert(newTodo);

    if (error) {
      console.error("Error adding todo:", error);
      return;
    }

    setTodosList((prev) => [newTodo, ...prev]);
  };

  const editTodo = async (id: string, updatedData: Todo) => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.error("Supabase environment variables are not configured.");
      return;
    }
    
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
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
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.error("Supabase environment variables are not configured.");
      return;
    }
    
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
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
