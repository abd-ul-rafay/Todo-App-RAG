import { z } from "zod";
import { v4 as uuidv4 } from "uuid";

export const todoSchema = z.object({
  id: z
    .string()
    .default(() => uuidv4())
    .optional(),
  title: z
    .string()
    .trim()
    .min(1, "Todo title cannot be empty")
    .max(25, "Todo title can't be longer than 25 characters"),
  description: z
    .string()
    .trim()
    .max(200, "Description can't be longer than 200 characters")
    .default("")
    .optional(),
  isDone: z.boolean().default(false).optional(),
  date: z
    .date()
    .default(() => new Date())
    .optional(),
});
