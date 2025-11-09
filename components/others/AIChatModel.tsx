"use client";

import { toast } from "sonner";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Bot, SendHorizontal } from "lucide-react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";

import Prompt from "@/types/prompt";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import promptSchema from "@/lib/schemas/prompt";
import { yupResolver } from "@hookform/resolvers/yup";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import {
  Dialog,
  DialogTitle,
  DialogHeader,
  DialogTrigger,
  DialogContent,
  DialogDescription,
} from "@/components/ui/dialog";

export default function AIChatModal() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("");

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm<Prompt>({
    resolver: yupResolver(promptSchema),
    defaultValues: {
      query: "",
    },
  });

  const onSubmit: SubmitHandler<Prompt> = async (values) => {
    if (!user) {
      toast.error("You must be logged in to chat with AI.");
      return;
    }

    setAnswer("");

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: values.query, user_id: user.id }),
      });

      if (!res.ok) {
        throw new Error("Failed to fetch AI response");
      }

      const data = await res.json();
      setAnswer(data.answer || "No response from AI");
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch AI response");
    } finally {
      reset();
    }
  };

  const handleOpenChange = (value: boolean) => {
    setOpen(value);
    if (!value) {
      reset();
      setAnswer("");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <div
            title="Chat with AI"
            className="p-3 rounded-full cursor-pointer bg-secondary text-secondary-foreground hover:bg-secondary/80"
          >
            <Bot className="w-8 h-8" />
          </div>
        </DialogTrigger>

        <DialogContent
          className="sm:max-w-lg"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>Ask AI about your Todos</DialogTitle>
            <DialogDescription>
              Type a question and the AI will help you with your todo list.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="query"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex gap-2">
                      <Input
                        {...field}
                        id="query"
                        placeholder="e.g. Group my todos"
                        autoComplete="off"
                      />
                      <Button type="submit" size="icon" disabled={isSubmitting}>
                        <SendHorizontal />
                      </Button>
                    </div>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              {isSubmitting && (
                <p className="text-sm pt-4 pb-1 animate-pulse">Generating response...</p>
              )}
              {answer && !isSubmitting && (
                <div className="prose prose-sm text-sm mt-4 p-3 border rounded-md max-h-64 overflow-y-auto">
                  <ReactMarkdown>{answer}</ReactMarkdown>
                </div>
              )}
            </FieldGroup>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
