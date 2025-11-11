import {
  uuid,
  jsonb,
  vector,
  pgTable,
  varchar,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const todos = pgTable("todos", {
  id: uuid("id").primaryKey().notNull(),
  title: varchar("title", { length: 50 }).notNull(),
  description: varchar("description", { length: 500 }),
  completed: boolean("completed").default(false),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  createdBy: uuid("created_by").notNull(),
  updatedBy: uuid("updated_by"),
  deletedBy: uuid("deleted_by"),
  isDeleted: boolean("is_deleted").default(false).notNull(),
});

export const todoEmbeddings = pgTable("todo_embeddings", {
  todo_id: uuid("todo_id").primaryKey().notNull(),
  createdBy: uuid("created_by").notNull(),
  embedding: vector("embedding", { dimensions: 1536 }).notNull(),
});

export const aiChats = pgTable("ai_chats", {
  id: uuid("id").primaryKey().notNull(),
  userId: uuid("user_id").notNull(),
  messages: jsonb("messages").notNull(), 
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});
