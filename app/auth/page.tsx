"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { SignInForm } from "@/components/SignInForm";
import { SignUpForm } from "@/components/SignUpForm";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.push("/");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <main className="mx-auto mt-10 max-w-md px-4">
      <Card className="border border-white/10 shadow-md hover:bg-white/5 transition">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-center mb-4">
            {isSignUp ? "Create an Account" : "Sign In"}
          </CardTitle>
        </CardHeader>

        <CardContent>{isSignUp ? <SignUpForm /> : <SignInForm />}</CardContent>

        <CardFooter className="flex justify-center">
          <p className="text-sm text-center text-white/70">
            {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
            <button
              type="button"
              className="text-white hover:underline ml-1 cursor-pointer"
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
