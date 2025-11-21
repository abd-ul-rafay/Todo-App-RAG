import { pinecone } from "@/clients.ts";

export async function upsertEmbedding(
  todoId: string,
  createdBy: string,
  embedding: number[]
) {
  const index = pinecone.index("todos");

  const vector = {
    id: todoId,
    values: embedding,
    metadata: {
      created_by: createdBy,
    },
  };

  await index.upsert([vector]);
}

export async function deleteEmbedding(todoId: string) {
  const index = pinecone.index(INDEX_NAME);
  await index.deleteOne(todoId);
}
