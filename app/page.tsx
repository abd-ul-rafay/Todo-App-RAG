import CreateButton from "@/components/CreateButton";
import TodosList from "@/components/TodosList";
import SupabaseSetupNotice from "@/components/SupabaseSetupNotice";

export default function Home() {
  const isSupabaseConfigured = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!isSupabaseConfigured) {
    return <SupabaseSetupNotice />;
  }

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Your Todos</h1>
        <CreateButton />
      </div>
      <TodosList />
    </main>
  );
}
