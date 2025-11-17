import { InferType } from "yup";

import promptSchema from "@/lib/schemas/prompt";

type Prompt = InferType<typeof promptSchema>;

export default Prompt;
