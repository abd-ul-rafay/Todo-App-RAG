"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { SignInForm } from "@/components/auth/SignInForm";
import { SignUpForm } from "@/components/auth/SignUpForm";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function AuthPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);

  useEffect(() => {
    if (user) {
      router.push("/");
    }
  });

  return (
    <main className="mx-auto mt-10 max-w-md px-4">
      <Card className="border border-white/10 shadow-md hover:bg-white/5 transition">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-center mb-4">
            {isSignUp ? "Create an Account" : "Sign In"}
          </CardTitle>
        </CardHeader>

        <CardContent>
          {isSignUp ? <SignUpForm setIsSignUp={setIsSignUp} /> : <SignInForm />}
        </CardContent>

        <CardFooter className="flex justify-center">
          <p className="text-sm text-center text-muted-foreground">
            {isSignUp ? "Already have an account? " : "Don’t have an account? "}
            <button
              type="button"
              className="hover:underline ml-1 cursor-pointer"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? "Sign in" : "Sign up"}
            </button>
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
