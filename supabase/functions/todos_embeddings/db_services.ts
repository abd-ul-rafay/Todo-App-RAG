import { supabase } from "@/clients.ts";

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
