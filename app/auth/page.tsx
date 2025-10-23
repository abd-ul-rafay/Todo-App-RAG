"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const { signUp, signIn, user } = useAuth();
  const router = useRouter();
  
  useEffect(() => {
    if (user) router.push("/");
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isSignUp) await signUp(email, password);
      else await signIn(email, password);
    } catch (error) {
      alert(error);
    }
  };

  return (
    <main className="mx-auto mt-8 max-w-md px-4">
      <h1 className="text-xl font-semibold mb-4">{isSignUp ? "Sign Up" : "Sign In"}</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="bg-blue-600 text-white p-2 rounded">
          {isSignUp ? "Create Account" : "Login"}
        </button>
      </form>

      <p className="mt-4 text-sm text-center">
        {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
        <button
          type="button"
          className="text-blue-500"
          onClick={() => setIsSignUp(!isSignUp)}
        >
          {isSignUp ? "Sign in" : "Sign up"}
        </button>
      </p>
    </main>
  );
}
