"use client";

import { useAtom } from "jotai";

import TodoFilterType from "@/types/todoFilter";
import { Button } from "@/components/ui/button";
import { todoFilterAtom } from "@/atoms/todoFilterAtom";

export default function TodoFilter() {
  const [filter, setFilter] = useAtom(todoFilterAtom);

  const filters: TodoFilterType[] = ["all", "active", "completed"];

  return (
    <div className="flex justify-center space-x-2 mb-4">
      {filters.map((f) => (
        <Button
          key={f}
          size="sm"
          variant={filter === f ? "secondary" : "outline"}
          onClick={() => setFilter(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </Button>
      ))}
    </div>
  );
}
