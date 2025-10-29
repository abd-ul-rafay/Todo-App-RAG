"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";
import Loading from "@/components/common/Loading";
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
  const { user, loading } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);

  useEffect(() => {
    if (!loading && user) router.push("/");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, user]);

  if (loading || (!loading && user)) {
    // when user is signing out too
    return <Loading />;
  }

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
          <p className="text-sm text-center text-white/70">
            {isSignUp ? "Already have an account? " : "Don’t have an account? "}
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
