import { z } from "zod";
import { todoSchema } from "@/lib/schemas/todo";

type Todo = z.infer<typeof todoSchema>;
export default Todo;
