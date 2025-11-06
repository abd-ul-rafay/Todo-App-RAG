export default function prepareEmbeddingsInput(todo) {
  if (!todo) return "";

  const title = todo.title;
  const description = todo.description || "No description";
  const status = `Status: ${todo.completed ? "completed" : "active"}`;

  return `Todo: ${title} - ${description} - ${status}`;
}
