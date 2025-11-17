CREATE TABLE "todo_embeddings" (
	"todo_id" uuid PRIMARY KEY NOT NULL,
	"embedding" vector(1536) NOT NULL
);
