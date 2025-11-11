import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

import createEmbeddings from "@/create_embeddings.ts";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

export default async function fetchTodos(user_id: string, query: string) {
  const queryEmbedding = await createEmbeddings(query);

  const { data: matches, error } = await supabase.rpc("match_todo_embeddings", {
    user_id: user_id,
    query_vector: queryEmbedding,
    match_count: 5,
  });

  if (error) throw error;

  const todos = matches?.map((m) => m.todos) || [];
  const similarities =
    matches?.map(
      (m) => `${[m.todos.title]}: ${Number(m.similarity.toFixed(3))}`
    ) || [];

  return { todos, similarities };
}
