"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/AuthContext";
import { signInSchema, signUpSchema } from "@/lib/schemas/auth";
import { SignInData, SignUpData } from "@/types/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signUp, signIn, user } = useAuth();
  const router = useRouter();

  const form = useForm<SignInData | SignUpData>({
    resolver: zodResolver(isSignUp ? signUpSchema : signInSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  const handleSubmit = async (data: SignInData | SignUpData) => {
    setIsLoading(true);
    try {
      if (isSignUp) {
        const { email, password, name } = data as SignUpData;
        await signUp(email, password, { name });
        toast("Check your email", {
          description: "Verify your account to log in.",
        });
        form.reset();
        setIsSignUp(false);
      } else {
        const { email, password } = data as SignInData;
        await signIn(email, password);
        toast("Welcome back", {
          description: "Logged in successfully.",
        });
      }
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
    <main className="mx-auto mt-10 max-w-md px-4">
      <Card className="border border-white/10 shadow-md hover:bg-white/5 transition">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-center mb-4">
            {isSignUp ? "Create an Account" : "Sign In"}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form
            id="auth-form"
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FieldGroup>
              {isSignUp && (
                <Field className="mb-4">
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    {...form.register("name")}
                    placeholder="Your name"
                    autoComplete="off"
                  />
                  <FieldError
                    errors={[
                      (
                        form.formState.errors as Record<
                          string,
                          { message?: string }
                        >
                      ).name,
                    ]}
                  />
                </Field>
              )}

              <Field className="mb-4">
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

              <Field className="mb-4">
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  {...form.register("password")}
                  placeholder="Enter password"
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                />
                <FieldError errors={[form.formState.errors.password]} />
              </Field>

              {isSignUp && (
                <Field className="mb-4">
                  <FieldLabel htmlFor="confirmPassword">
                    Confirm Password
                  </FieldLabel>
                  <Input
                    id="confirmPassword"
                    type="password"
                    {...form.register("confirmPassword")}
                    placeholder="Confirm password"
                    autoComplete="new-password"
                  />
                  <FieldError
                    errors={[
                      (
                        form.formState.errors as Record<
                          string,
                          { message?: string }
                        >
                      ).confirmPassword,
                    ]}
                  />
                </Field>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full mt-2 flex items-center justify-center gap-2"
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                {isSignUp ? "Create Account" : "Sign In"}
              </Button>
            </FieldGroup>
          </form>
        </CardContent>

        <CardFooter className="flex justify-center">
          <p className="text-sm text-center text-white/70">
            {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
            <button
              type="button"
              className="text-white hover:underline ml-1 cursor-pointer"
              onClick={() => {
                form.reset();
                setIsSignUp(!isSignUp);
              }}
            >
              {isSignUp ? "Sign in" : "Sign up"}
            </button>
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
