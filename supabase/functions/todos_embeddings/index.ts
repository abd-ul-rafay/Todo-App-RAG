import { serve } from "https://deno.land/std@0.170.0/http/server.ts";

import createEmbeddings from "@/create_embeddings.ts";
import prepareEmbeddingsInput from "@/prepare_input.ts";
import { upsertEmbedding, deleteEmbedding } from "@/pinecone_services.ts";

serve(async (req) => {
  try {
    const { todo, op } = await req.json();
    if (!todo) throw new Error("Missing todo in request");

    const id = todo.id;

    if (op === "DELETE") {
      // when hard deleted by developer
      await deleteEmbedding(id);
    } else {
      const input = prepareEmbeddingsInput(todo);
      const embedding = await createEmbeddings(input);
      await upsertEmbedding(id, embedding, todo.created_by, todo.is_deleted);
    }

    console.log(
      `✅ Todo ID: ${id} | ${
        todo.is_deleted || op === "DELETE"
          ? "Deleted"
          : todo.updated_by
          ? "Updated"
          : "Created"
      } record`
    );

    return new Response(JSON.stringify({ todo }), { status: 200 });
  } catch (err) {
    console.error(`❌ ${err?.message || err}`);
    return new Response(JSON.stringify({ error: "Something went wrong" }), {
      status: 500,
    });
  }
});
