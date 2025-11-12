import OpenAI from "npm:openai";

import { systemInstruction } from "@/consts.ts";

const client = new OpenAI({
  apiKey: Deno.env.get("OPENAI_API_KEY"),
});

export default async function generateResponse(query, conversation = [], todos = []) {
  const systemContent = `
    ${systemInstruction}
    ${
      todos.length > 0
        ? `User's relevant todos: ${JSON.stringify(todos)}.`
        : "No relevant todos were found."
    }
    There may be more todos. Inform the user that there may be additional todos not included here.
  `.trim();

  const messages = [
    { role: "system", content: systemContent },
    ...conversation,
    { role: "user", content: query },
  ];

  const stream = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    stream: true,
  });

  const encoder = new TextEncoder();
  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.choices[0].delta?.content;
        if (text) controller.enqueue(encoder.encode(text));
      }
      controller.close();
    },
  });

  return readableStream;
}
