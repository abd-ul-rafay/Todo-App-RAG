"use client";

import { Button } from "@/components/ui/button";
import { ListTodo } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CreateButton() {
  const router = useRouter();

  const handleCreate = () => {
    router.push("/todos/create");
  };

  return (
    <Button variant="secondary" onClick={handleCreate}>
      <ListTodo className="w-4 h-4 mr-1" /> Create New Todo
    </Button>
  );
}
