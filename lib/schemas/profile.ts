import * as yup from "yup";

import { signUpSchema } from "@/lib/schemas/auth";

const profileSchema = yup.object({
  name: signUpSchema.fields.name as yup.StringSchema<string>,
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
});

export default profileSchema;
