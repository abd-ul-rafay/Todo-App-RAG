export default async function createEmbeddings(
  text: string
): Promise<number[]> {
  const response = await fetch("https://api.voyageai.com/v1/embeddings", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Deno.env.get("VOYAGE_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "voyage-lite-02-instruct",
      input: text,
    }),
  });

  const data = await response.json();
  return data.data[0].embedding;
}
