"use client";

import { toast } from "sonner";
import { useState } from "react";

import Message from "@/types/message";
import { useAuth } from "@/context/AuthContext";
import AIChatInput from "@/components/ai-chat/AIChatInput";
import AIChatTrigger from "@/components/ai-chat/AIChatTrigger";
import AIChatMessages from "@/components/ai-chat/AIChatMessages";
import {
  Dialog,
  DialogTitle,
  DialogHeader,
  DialogContent,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";

export default function AIChatModal() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const handleOpenChange = (value: boolean) => {
    setOpen(value);
    if (!value) setMessages([]);
  };

  const handleSendMessage = async (query: string) => {
    if (!user) {
      toast.error("You must be logged in to chat with AI.");
      return;
    }

    const newUserMessage: Message = { role: "user", content: query };
    const tempLoadingMessage: Message = {
      role: "assistant",
      content: "Generating response...",
    };

    setMessages((prev) => [...prev, newUserMessage, tempLoadingMessage]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query,
          user_id: user.id,
          conversation: messages,
        }),
      });

      if (!res.ok || !res.body) throw new Error("Failed to fetch AI response");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let partial = "";

      setMessages((prev) => {
        const updated = [...prev];
        updated.pop(); // remove "Loading..."
        updated.push({ role: "assistant", content: partial }); 
        return updated;
      });

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        partial += decoder.decode(value);
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: partial };
          return updated;
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch AI response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <AIChatTrigger />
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

          <AIChatMessages messages={messages} />
          <AIChatInput onSubmit={handleSendMessage} loading={loading} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
