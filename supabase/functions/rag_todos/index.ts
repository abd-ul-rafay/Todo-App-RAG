import OpenAI from "npm:openai";
import { serve } from "https://deno.land/std@0.170.0/http/server.ts";
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

import createEmbeddings from "./create_embeddings.ts";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

const client = new OpenAI({
  apiKey: Deno.env.get("OPENAI_API_KEY"),
});

serve(async (req) => {
  try {
    const { query, user_id } = await req.json();
    if (!query || !user_id) {
      return new Response(
        JSON.stringify({ error: "Missing query or user_id" }),
        { status: 400 }
      );
    }

    // const queryEmbedding = await createEmbeddings(query);
    const queryEmbedding = Array.from({ length: 1536 }, () => Math.random()); // dummy for now

    const { data: matches, error } = await supabase.rpc(
      "match_todo_embeddings",
      {
        user_id_filter: user_id,
        query_vector: queryEmbedding,
        match_count: 5,
      }
    );

    if (error) throw error;

    const todos = matches?.map((m) => m.todos) || [];

    const systemContent = `
      You are a professional AI assistant. Use only the todos provided to answer the user's query. Treat the todos as authoritative context fetched by the system; do not ask the user for additional information. 

      ${
        todos.length > 0
          ? `Here are the user's relevant todos: ${JSON.stringify(todos)}`
          : "No relevant todos found for this user. Answer based on this empty list without asking the user for more details."
      }
      `.trim();

    const messages = [
      { role: "system", content: systemContent },
      { role: "user", content: query },
    ];

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
    });

    const answer = completion.choices[0].message.content;

    return new Response(JSON.stringify({ answer }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
});
