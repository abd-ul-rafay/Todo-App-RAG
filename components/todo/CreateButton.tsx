"use client";

import { ListTodo } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export default function CreateButton() {
  const router = useRouter();

  const handleCreate = () => {
    router.push("/todos/create");
  };

  return (
    <Button variant="secondary" onClick={handleCreate}>
      <ListTodo className="w-4 h-4 mr-1" />{" "}
      <p>
        Create<span className="hidden sm:inline"> New Todo</span>
      </p>
    </Button>
  );
}
