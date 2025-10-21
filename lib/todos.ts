import Todo from "@/types/todo";

export const todos: Todo[] = [
  {
    id: "1",
    title: "Finish Next.js Todo App",
    description: "Implement form validation with Zod",
    isDone: false,
    date: new Date(),
  },
  {
    id: "2",
    title: "Read about Next.js Server Components",
    description: "",
    isDone: true,
    date: new Date(),
  },
  {
    id: "3",
    title: "Refactor context logic",
    description: "Move hooks to separate files",
    isDone: false,
    date: new Date(),
  },
];

export function getTodoById(id: string): Todo | undefined {
  return todos.find((todo) => todo.id === id);
}
