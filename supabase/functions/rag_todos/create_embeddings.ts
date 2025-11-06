import OpenAI from "npm:openai";

const client = new OpenAI({
  apiKey: Deno.env.get("OPENAI_API_KEY"),
});

export default async function createEmbeddings(
  text: string
): Promise<number[]> {
  if (!text) throw new Error("No text provided for embeddings");

  const response = await client.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });

  const embedding = response.data[0].embedding;

  return embedding;
}
