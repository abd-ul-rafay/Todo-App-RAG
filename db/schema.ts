import {
  pgTable,
  uuid,
  varchar,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const todos = pgTable("todos", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: varchar("title", { length: 25 }).notNull(),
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
  status: varchar("status"),
});
