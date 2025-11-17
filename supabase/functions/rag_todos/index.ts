import { serve } from "https://deno.land/std@0.170.0/http/server.ts";

import fetchTodos from "@/fetch_todos.ts";
import saveChatMessage from "@/save_message.ts";
import generateResponse from "@/generate_response.ts";

serve(async (req) => {
  try {
    const { query, user_id, conversation = [] } = await req.json();

    if (!query || !user_id) {
      return new Response(
        JSON.stringify({ error: "Missing query or user_id" }),
        { status: 400 }
      );
    }

    saveChatMessage(user_id, "user", query);

    const { todos, similarities } = await fetchTodos(user_id, query);

    if (similarities.length > 0) {
      console.log(
        `✅ Query: "${query}" | Fetched todos: ${JSON.stringify(similarities)}`
      );
    } else {
      console.log(`ℹ️ Query: "${query}" | No todos fetched`);
    }

    const readableStream = await generateResponse(
      query,
      conversation,
      todos,
      user_id
    );

    return new Response(readableStream, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
});
