import { toast } from "sonner";
import { useState } from "react";

import Message from "@/types/message";
import { useAuth } from "@/context/AuthContext";

const useAIChat = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);

  const fetchMessages = async () => {
    setInitialLoading(true);

    try {
      const res = await fetch(`/api/ai-chat/messages?user_id=${user?.id}`);
      if (!res.ok) throw new Error("Failed to fetch messages");
      const data = await res.json();

      const formatted: Message[] = data.map((msg: Message) => ({
        role: msg.role,
        content: msg.content,
      }));

      setMessages(formatted);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load previous messages");
    } finally {
      setInitialLoading(false);
    }
  };

  const sendMessage = async (query: string) => {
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
        updated.pop();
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

  const resetMessages = () => setMessages([]);

  return {
    messages,
    loading,
    sendMessage,
    resetMessages,
    initialLoading,
    fetchMessages,
  };
};

export default useAIChat;
