import { format } from "https://deno.land/std@0.210.0/datetime/mod.ts";

export default function prepareEmbeddingsInput(todo) {
  const title = todo.title;
  const description = todo.description || "not provided";
  const status = todo.completed ? "completed" : "active";
  const createdAt = format(new Date(todo.created_at), "yyyy-MM-dd");

  return `Todo is ${title}, 
    description is ${description}, 
    status is ${status}, and
    created at ${createdAt}`;
}
