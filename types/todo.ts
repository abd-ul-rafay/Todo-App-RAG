import { z } from "zod";
import { todoSchema } from "@/lib/schemas/todo";

export type BaseTodo = z.infer<typeof todoSchema>;

export default interface Todo extends BaseTodo {
  id: string;
  completed: boolean;
  createdAt: string;
  updatedAt?: string;
  deletedAt?: string;
  createdBy: string;
  updatedBy?: string;
  deletedBy?: string;
  isDeleted: boolean;
}
