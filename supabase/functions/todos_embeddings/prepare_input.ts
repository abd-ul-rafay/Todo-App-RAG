import { format } from "https://deno.land/std@0.210.0/datetime/mod.ts";
import moment from "https://deno.land/x/momentjs@2.29.1-deno/mod.ts";

export default function prepareEmbeddingsInput(todo) {
  const title = todo.title;
  const description = todo.description || "not provided";
  const status = todo.completed ? "completed" : "active";
  const createdAt = moment(todo.created_at).format("MMMM Do YYYY, h:mm a");

  return `Todo is ${title}, 
    description is ${description}, 
    status is ${status}, and
    created at ${createdAt}`;
}
