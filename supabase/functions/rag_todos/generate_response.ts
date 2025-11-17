import OpenAI from "npm:openai";

import { openai } from "@/clients.ts";
import { systemInstruction } from "@/consts.ts";
import saveChatMessage from "@/save_message.ts";

export default async function generateResponse(
  query,
  conversation = [],
  todos = [],
  userId: string
) {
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

  const stream = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    stream: true,
  });

  const encoder = new TextEncoder();
  let fullResponse = "";

  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.choices[0].delta?.content;
        if (text) {
          fullResponse += text;
          controller.enqueue(encoder.encode(text));
        }
      }

      if (fullResponse) {
        try {
          await saveChatMessage(userId, "assistant", fullResponse);
        } catch (err) {
          console.error("Failed to save AI message:", err);
        }
      }

      controller.close();
    },
  });

  return readableStream;
}
