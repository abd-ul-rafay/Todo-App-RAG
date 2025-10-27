"use client";

import { toast } from "sonner";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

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

export function SignUpForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { signUp } = useAuth();

  const form = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const handleSubmit = async (data: SignUpData) => {
    setIsLoading(true);
    try {
      await signUp(data.email, data.password, { name: data.name });
      toast("Check your email", {
        description: "Verify your account to log in.",
      });
      form.reset();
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
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
      <FieldGroup>
        <Field className="mb-2">
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            {...form.register("name")}
            placeholder="Your name"
            autoComplete="off"
          />
          <FieldError errors={[form.formState.errors.name]} />
        </Field>

        <Field className="mb-2">
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            {...form.register("email")}
            placeholder="you@example.com"
            autoComplete="email"
          />
          <FieldError errors={[form.formState.errors.email]} />
        </Field>

        <Field className="mb-2">
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            {...form.register("password")}
            placeholder="Enter password"
            autoComplete="new-password"
          />
          <FieldError errors={[form.formState.errors.password]} />
        </Field>

        <Field className="mb-2">
          <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
          <Input
            id="confirmPassword"
            type="password"
            {...form.register("confirmPassword")}
            placeholder="Confirm password"
            autoComplete="new-password"
          />
          <FieldError errors={[form.formState.errors.confirmPassword]} />
        </Field>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 flex items-center justify-center gap-2"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          Create Account
        </Button>
      </FieldGroup>
    </form>
  );
}
