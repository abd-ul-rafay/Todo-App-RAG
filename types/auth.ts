import { InferType } from "yup";

import { signInSchema, signUpSchema } from "@/lib/schemas/auth";

export type SignInData = InferType<typeof signInSchema>;
export type SignUpData = InferType<typeof signUpSchema>;
