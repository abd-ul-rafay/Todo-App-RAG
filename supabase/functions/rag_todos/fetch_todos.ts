import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

import { supabase } from "@/clients.ts";
import createEmbeddings from "@/create_embeddings.ts";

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
