import { z } from "zod";
import { signUpSchema } from "@/lib/schemas/auth";

export const profileSchema = z.object({
  name: signUpSchema.shape.name,
  email: z.string().email(),
});

export type ProfileData = z.infer<typeof profileSchema>;
