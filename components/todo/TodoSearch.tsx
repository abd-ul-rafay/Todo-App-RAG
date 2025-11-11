"use client";

import { useAtom } from "jotai";
import { Search } from "lucide-react";

import { Card } from "@/components/ui/card";
import { todoSearchAtom } from "@/atoms/todoSearchAtom";

export default function TodoSearch() {
  const [search, setSearch] = useAtom(todoSearchAtom);

  return (
    <Card className="mb-4 flex-row items-center justify-start gap-2 rounded-md px-3 py-2">
      <Search className="opacity-60" />
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by title or description"
        className="w-full bg-inherit placeholder:text-muted-foreground border-none outline-none focus:outline-none focus:ring-0 p-1"
      />
    </Card>
  );
}
