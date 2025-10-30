import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";

import Todo from "@/types/todo";
import TodoFilterType from "@/types/todoFilter";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function filterTodos(todos: Todo[], filter: TodoFilterType) {
  if (filter === "active") return todos.filter((t) => !t.completed);
  if (filter === "completed") return todos.filter((t) => t.completed);
  return todos;
}
