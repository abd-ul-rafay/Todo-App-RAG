import OpenAI from "npm:openai";

const client = new OpenAI({
  apiKey: Deno.env.get("OPENAI_API_KEY"),
});

export default async function createEmbeddings(text: string): Promise<number[]> {
  const response = await client.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });

  return response.data[0].embedding;
}
