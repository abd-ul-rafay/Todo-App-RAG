export default function prepareEmbeddingsInput(todo) {
  const title = todo.title;
  const description = todo.description || "Not provided";
  const status = todo.completed ? "Completed" : "Active";

  return `Todo is "${title}", Description is "${description}" and Status is "${status}"`;
}
