import * as yup from "yup";

const todoSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(1, "Todo title cannot be empty")
    .max(25, "Todo title cannot be longer than 25 characters")
    .required("Todo title cannot be empty"),
  description: yup
    .string()
    .trim()
    .max(200, "Description cannot be longer than 200 characters")
    .optional()
    .default(""),
});

export default todoSchema;
