"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";
import Loading from "@/components/common/Loading";
import TodosList from "@/components/todo/TodosList";
import CreateButton from "@/components/todo/CreateButton";

export default function Home() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, loading]);

  if (loading || !user) {
    return <Loading message="Authenticating..." />;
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
