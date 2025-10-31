import TodosList from "@/components/todo/TodosList";
import CreateButton from "@/components/todo/CreateButton";

export default function Home() {
  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="sm:text-xl font-semibold">Your Todos</h1>
        <CreateButton />
      </div>
      <TodosList />
    </main>
  );
}
