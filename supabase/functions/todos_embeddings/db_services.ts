import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

export async function upsertEmbedding(
  todoId: string,
  createdBy: string,
  embedding: number[]
) {
  const { data, error } = await supabase
    .from("todo_embeddings")
    .upsert([{ todo_id: todoId, created_by: createdBy, embedding }], {
      onConflict: "todo_id",
    });

  if (error) throw error;
  return data;
}

export async function deleteEmbedding(todoId: string) {
  const { data, error } = await supabase
    .from("todo_embeddings")
    .delete()
    .eq("todo_id", todoId);
  if (error) throw error;
  return data;
}
