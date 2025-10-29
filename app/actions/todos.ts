"use server";

import { and, eq } from "drizzle-orm";

import Todo from "@/types/todo";
import { todos } from "@/db/schema";
import { db } from "@/db/drizzleClient";

export async function getTodoById(id: string): Promise<Todo | null> {
  const result = await db
    .select()
    .from(todos)
    .where(and(eq(todos.id, id), eq(todos.isDeleted, false)));
  const item = result[0];

  if (!item) return null;

  return {
    ...item,
    description: item.description ?? "",
    completed: item.completed ?? false,
    createdAt: item.createdAt?.toString(),
    updatedAt: item.updatedAt?.toString() ?? undefined,
    deletedAt: item.deletedAt?.toString() ?? undefined,
    updatedBy: item.updatedBy ?? undefined,
    deletedBy: item.deletedBy ?? undefined,
  };
}
