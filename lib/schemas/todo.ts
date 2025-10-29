import { z } from "zod";

export const todoSchema = z.object({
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
});
