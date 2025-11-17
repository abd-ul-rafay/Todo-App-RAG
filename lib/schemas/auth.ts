import * as yup from "yup";

export const signInSchema = yup.object({
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  password: yup.string().required("Password cannot be empty"),
});

const strongPasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`]).{6,}$/;

export const signUpSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot be more than 50 characters")
    .required("Name is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .matches(
      strongPasswordRegex,
      "Password must have uppercase, lowercase, digit, and symbol"
    )
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .min(6, "Please confirm your password")
    .required("Please confirm your password")
    .oneOf([yup.ref("password")], "Passwords do not match"),
});
