"use client";

import { toast } from "sonner";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

import { SignInData } from "@/types/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { signInSchema } from "@/lib/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";

export function SignInForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useAuth();

  const form = useForm<SignInData>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleSubmit = async (data: SignInData) => {
    setIsLoading(true);
    try {
      await signIn(data.email, data.password);
      toast("Welcome back", { description: "Logged in successfully." });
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
            autoComplete="current-password"
          />
          <FieldError errors={[form.formState.errors.password]} />
        </Field>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 flex items-center justify-center gap-2"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          Sign In
        </Button>
      </FieldGroup>
    </form>
  );
}
