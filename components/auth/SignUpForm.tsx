"use client";

import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { Dispatch, SetStateAction, useState } from "react";

import { SignUpData } from "@/types/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { signUpSchema } from "@/lib/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";

interface ISignUpFormProps {
  setIsSignUp: Dispatch<SetStateAction<boolean>>;
}

export function SignUpForm({ setIsSignUp }: ISignUpFormProps) {
  const { signUp } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (data: SignUpData) => {
    setIsLoading(true);
    try {
      await signUp(data.email, data.password, { name: data.name });
      toast("Check your email", {
        description: "Verify your account to log in.",
      });
      reset();
      setIsSignUp(false);
    } catch (error) {
      toast("Error", {
        description:
          error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FieldGroup>
        <Field className="mb-2">
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            {...register("name")}
            placeholder="Your name"
            autoComplete="off"
          />
          <FieldError errors={[errors.name]} />
        </Field>

        <Field className="mb-2">
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            autoComplete="email"
          />
          <FieldError errors={[errors.email]} />
        </Field>

        <Field className="mb-2">
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            {...register("password")}
            placeholder="Enter password"
            autoComplete="new-password"
          />
          <FieldError errors={[errors.password]} />
        </Field>

        <Field className="mb-2">
          <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
          <Input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword")}
            placeholder="Confirm password"
            autoComplete="new-password"
          />
          <FieldError errors={[errors.confirmPassword]} />
        </Field>

        <Button
          type="submit"
          isLoading={isLoading}
          className="w-full mt-2 flex items-center justify-center gap-2"
        >
          Create Account
        </Button>
      </FieldGroup>
    </form>
  );
}
