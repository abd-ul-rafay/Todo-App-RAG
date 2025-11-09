"use client";

import { useAtom } from "jotai";

import { filterTodos } from "@/lib/utils";
import { useTodos } from "@/hooks/uesTodos";
import { useAuth } from "@/context/AuthContext";
import Loading from "@/components/common/Loading";
import TodoItem from "@/components/todo/TodoItem";
import { todoFilterAtom } from "@/atoms/todoFilterAtom";
import { todoSearchAtom } from "@/atoms/todoSearchAtom";

export default function TodosList() {
  const { user } = useAuth();
  const {
    todosQuery: { isLoading, data: todos = [] },
  } = useTodos();

  const [filter] = useAtom(todoFilterAtom);
  const [search] = useAtom(todoSearchAtom);

  if (!user) {
    return <Loading />;
  }

  if (isLoading) {
    return <Loading message="Loading todos..." />;
  }

  const filteredTodos = filterTodos(todos, filter, search);

  return (
    <section>
      <div className="grid gap-4 mb-8">
        {filteredTodos.length === 0 ? (
          <p className="text-center mt-8">No todos to show.</p>
        ) : (
          filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>
    </section>
  );
}
