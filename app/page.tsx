import TodosList from "@/components/todo/TodosList";
import TodoFilter from "@/components/todo/TodoFilter";
import TodoSearch from "@/components/todo/TodoSearch";
import CreateButton from "@/components/todo/CreateButton";
import AIChatModal from "@/components/ai-chat/AIChatModal";

export default function Home() {
  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="sm:text-xl font-semibold">Your Todos</h1>
        <CreateButton />
      </div>
      <TodoFilter />
      <TodoSearch />
      <TodosList />
      <AIChatModal />
    </main>
  );
}
