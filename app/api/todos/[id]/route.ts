import moment from "moment";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { todos } from "@/db/schema";
import { db } from "@/db/drizzleClient";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { params } = context;
  const { id } = await params; 

  const body = await req.json();
  const { title, description, completed, updatedBy } = body;

  await db
    .update(todos)
    .set({
      title,
      description,
      completed,
      updatedBy,
      updatedAt: moment().toDate(),
    })
    .where(eq(todos.id, id));

  return NextResponse.json({ success: true });
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { params } = context;
  const { id } = await params; 

  const body = await req.json();
  const { deletedBy } = body;

  if (!deletedBy) {
    return NextResponse.json({ error: "Missing deletedBy" }, { status: 400 });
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
