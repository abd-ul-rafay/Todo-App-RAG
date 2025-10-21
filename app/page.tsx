import CreateTodoButton from "@/components/CreateTodoButton";
import TodosList from "@/components/TodosList";

export default function Home() {
  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Your Todos</h1>
        <CreateTodoButton />
      </div>
      <TodosList />
    </main>
  );
}
