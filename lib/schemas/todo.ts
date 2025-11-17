import * as yup from "yup";

const todoSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(1, "Todo title cannot be empty")
    .max(50, "Todo title cannot be longer than 50 characters")
    .required("Todo title cannot be empty"),
  description: yup
    .string()
    .trim()
    .max(500, "Description cannot be longer than 500 characters")
    .optional()
    .default(""),
});

export default todoSchema;
