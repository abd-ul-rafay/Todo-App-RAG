import * as yup from "yup";

const promptSchema = yup.object({
  query: yup
    .string()
    .trim()
    .min(1, "Query cannot be empty")
    .max(500, "Query cannot be longer than 500 characters")
    .required("Query is required"),
});

export default promptSchema;
