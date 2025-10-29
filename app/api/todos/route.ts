import moment from "moment";
import { v4 as uuidv4 } from "uuid";
import { NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";

import { todos } from "@/db/schema";
import { db } from "@/db/drizzleClient";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const createdBy = searchParams.get("createdBy");

  if (!createdBy) {
    return NextResponse.json({ error: "Missing createdBy" }, { status: 400 });
  }

  const data = await db
    .select()
    .from(todos)
    .where(and(eq(todos.createdBy, createdBy), eq(todos.isDeleted, false)))
    .orderBy(desc(todos.createdAt));

  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { title, description, createdBy } = body;

  if (!title || !createdBy) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  const newTodo = {
    id: uuidv4(),
    title,
    description,
    createdBy,
  };

  await db.insert(todos).values(newTodo);
  return NextResponse.json({ data: newTodo });
}

export async function PUT(req: Request) {
  const body = await req.json();
  const { id, updatedBy, ...fields } = body;

  if (!id) {
    return NextResponse.json({ error: "Missing todo id" }, { status: 400 });
  }

  await db
    .update(todos)
    .set({
      title: fields.title,
      description: fields.description,
      completed: fields.completed,
      updatedBy,
      updatedAt: moment().toDate(),
    })
    .where(eq(todos.id, id));

  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const body = await req.json();
  const { id, deletedBy } = body;

  if (!id || !deletedBy) {
    return NextResponse.json(
      { error: "Missing id or deletedBy" },
      { status: 400 }
    );
  }

  await db
    .update(todos)
    .set({
      isDeleted: true,
      deletedAt: moment().toDate(),
      deletedBy,
    })
    .where(eq(todos.id, id));

  return NextResponse.json({ success: true });
}
