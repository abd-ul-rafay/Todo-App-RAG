import { supabase, pinecone } from "@/clients.ts";
import createEmbeddings from "@/create_embeddings.ts";

export default async function fetchTodos(user_id: string, query: string) {
  const queryEmbedding = await createEmbeddings(query);

  const index = pinecone.index("todos");

  const response = await index.query({
    vector: queryEmbedding,
    topK: 5,
    includeMetadata: true,
    filter: {
      created_by: user_id,
      is_deleted: false,
    },
  });

  const matches = response.matches || [];

  if (matches.length === 0) {
    return { todos: [], similarities: [] };
  }

  const ids = matches.map((m) => m.id);

  const { data: todos, error } = await supabase
    .from("todos")
    .select("*")
    .in("id", ids);

  if (error) throw error;

  const similarities = matches.map(
    (m) => `${todos.find((t) => t.id === m.id)?.title}: ${m.score.toFixed(3)}`
  );

  return { todos, similarities };
}
