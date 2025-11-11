import OpenAI from "npm:openai";
import { serve } from "https://deno.land/std@0.170.0/http/server.ts";
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

import { systemInstruction } from "@/consts.ts";
import createEmbeddings from "@/create_embeddings.ts";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

const client = new OpenAI({
  apiKey: Deno.env.get("OPENAI_API_KEY"),
});

serve(async (req) => {
  try {
    const { query, user_id, conversation = [] } = await req.json();

    if (!query || !user_id) {
      return new Response(
        JSON.stringify({ error: "Missing query or user_id" }),
        { status: 400 }
      );
    }

    const queryEmbedding = await createEmbeddings(query);

    const { data: matches, error } = await supabase.rpc(
      "match_todo_embeddings",
      {
        user_id: user_id,
        query_vector: queryEmbedding,
        match_count: 5,
      }
    );

    if (error) throw error;

    const todos = matches?.map((m) => m.todos) || [];

    const todosWithSimilarity =
      matches?.map(
        (m) => `${[m.todos.title]}: ${Number(m.similarity.toFixed(3))}`
      ) || [];

    if (todosWithSimilarity.length > 0) {
      console.log(
        `✅ Query: ${query} | Fetched todos: ${JSON.stringify(
          todosWithSimilarity
        )}`
      );
    } else {
      console.log(`⭕ Query: ${query} | No todos fetched`);
    }

    const systemContent = `
      ${systemInstruction}
      ${
        todos.length > 0
          ? `User's relevant todos: ${JSON.stringify(todos)}.`
          : "No relevant todos were found."
      }
      There maybe more todos. Inform the user that there may be additional todos not included here.
      `.trim();

    const messages = [
      { role: "system", content: systemContent },
      ...conversation,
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
