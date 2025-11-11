import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";

import Todo from "@/types/todo";
import TodoFilterType from "@/types/todoFilter";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function filterTodos(
  todos: Todo[],
  filter: TodoFilterType,
  search: string
) {
  let result = todos;

  if (filter === "active") {
    result = result.filter((t) => !t.completed);
  }

  if (filter === "completed") {
    result = result.filter((t) => t.completed);
  }

  if (search) {
    const keyword = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(keyword) ||
        (t.description || "").toLowerCase().includes(keyword)
    );
  }

  return result;
}
