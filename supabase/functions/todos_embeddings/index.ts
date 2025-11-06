import { serve } from "https://deno.land/std@0.170.0/http/server.ts";

import createEmbeddings from "./create_embeddings.ts";
import prepareEmbeddingsInput from "./prepare_input.ts";
import { upsertEmbedding, deleteEmbedding } from "./db_services.ts";

serve(async (req) => {
  const { todo } = await req.json();

  if (!todo) {
    return new Response(JSON.stringify({ error: "Missing todo" }), {
      status: 400,
    });
  }

  if (!todo.is_deleted) {
    // const embeddingsInput = prepareEmbeddingsInput(todo);
    // const embedding = await createEmbeddings(embeddingsInput);
    const embedding = Array.from({ length: 1536 }, () => Math.random()); // dummy for now

    console.log("⚙️ Creating/updating embeddings");
    await upsertEmbedding(todo.id, todo.created_by, embedding);
  } else {
    await deleteEmbedding(todo.id);
    console.log("⚙️ Deleting embeddings");
  }

  console.log("✅ Fetched todo:", todo);
  return new Response(JSON.stringify({ todo }), { status: 200 });
});
