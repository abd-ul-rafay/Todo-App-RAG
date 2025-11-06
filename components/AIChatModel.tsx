"use client";

import { toast } from "sonner";
import { useState } from "react";
import { Bot } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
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
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!query.trim()) return;

    if (!user) {
      toast.error("You must be logged in to chat with AI.");
      return;
    }

    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, user_id: user.id }),
      });

      if (!res.ok) throw new Error("Failed to fetch AI response");

      const data = await res.json();
      setAnswer(data.answer || "No response from AI");
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch AI response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="secondary" className="rounded-full">
            <Bot />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Ask AI about your Todos</DialogTitle>
            <DialogDescription>
              Type a question and the AI will help you with your todo list.
            </DialogDescription>
          </DialogHeader>

          <Textarea
            placeholder="Type your query..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mb-4"
            rows={4}
          />

          <Button onClick={handleSubmit} disabled={loading} className="mb-4">
            {loading ? "Loading..." : "Send"}
          </Button>

          {answer && (
            <div className="p-4 border rounded text-sm whitespace-pre-line">
              {answer}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
