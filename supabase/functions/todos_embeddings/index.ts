import { serve } from "https://deno.land/std@0.170.0/http/server.ts";

import createEmbeddings from "@/create_embeddings.ts";
import prepareEmbeddingsInput from "@/prepare_input.ts";
import { upsertEmbedding, deleteEmbedding } from "@/db_services.ts";

serve(async (req) => {
  try {
    const { todo } = await req.json();
    if (!todo) throw new Error("Missing todo in request");

    const id = todo.id;
    let input = "";

    if (!todo.is_deleted) {
      input = prepareEmbeddingsInput(todo);
      // const embedding = await createEmbeddings(input);
      const embedding = Array.from({ length: 1536 }, () => Math.random());
      await upsertEmbedding(id, todo.created_by, embedding);
    } else {
      await deleteEmbedding(id);
    }

    console.log(
      `✅ Todo ID: ${id} | ${
        todo.is_deleted ? "Deleted" : "Created"
      } embeddings${input ? ` | Input: ${input}` : ""}`
    );

    return new Response(JSON.stringify({ todo }), { status: 200 });
  } catch (err) {
    console.error(`❌ ${err?.message || err}`);
    return new Response(JSON.stringify({ error: "Something went wrong" }), {
      status: 500,
    });
  }
});
