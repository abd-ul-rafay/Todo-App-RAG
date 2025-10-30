"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

interface INotFoundProps {
  label: string;
}

export default function NotFound({ label }: INotFoundProps) {
  const router = useRouter();

  return (
    <main className="mx-auto mt-36 max-w-2xl px-4 text-center">
      <h1 className="text-2xl font-semibold">{label} not found</h1>
      <p className="mt-2 text-white/60">
        The {label.toLowerCase()} you’re looking for doesn’t exist.
      </p>
      <Button
        onClick={() => router.back()}
        className="mt-6"
      >
        Go Back
      </Button>
    </main>
  );
}
