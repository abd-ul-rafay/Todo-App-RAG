"use client";

import { toast } from "sonner";
import { useState } from "react";
import { Bot, Loader, SendHorizontal } from "lucide-react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";

import Prompt from "@/types/prompt";
import Message from "@/types/message";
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
  const [messages, setMessages] = useState<Message[]>([]);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm<Prompt>({
    resolver: yupResolver(promptSchema),
    defaultValues: { query: "" },
  });

  const onSubmit: SubmitHandler<Prompt> = async (values) => {
    if (!user) {
      toast.error("You must be logged in to chat with AI.");
      return;
    }

    const newUserMessage: Message = { role: "user", content: values.query };
    setMessages((prev) => [...prev, newUserMessage]);

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: values.query,
          user_id: user.id,
          conversation: messages,
        }),
      });

      if (!res.ok) throw new Error("Failed to fetch AI response");

      const data = await res.json();

      const newAIMessage: Message = { role: "assistant", content: data.answer };
      setMessages((prev) => [...prev, newAIMessage]);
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
      setMessages([]);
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

          <div className="h-64 overflow-y-auto border p-2 mb-2 rounded">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`mb-2 ${
                  msg.role === "user" ? "text-right" : "text-left"
                }`}
              >
                <div
                  className="inline-block p-2 rounded bg-secondary"
                  dangerouslySetInnerHTML={{
                    __html: msg.content ?? "No response!",
                  }}
                />
              </div>
            ))}
          </div>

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
                        {isSubmitting ? (
                          <Loader className="animate-spin" />
                        ) : (
                          <SendHorizontal />
                        )}
                      </Button>
                    </div>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
