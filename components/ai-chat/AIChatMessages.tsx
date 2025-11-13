import { useEffect, useRef } from "react";

import Message from "@/types/message";

interface IAIChatMessagesProps {
  messages: Message[];
}

export default function AIChatMessages({ messages }: IAIChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="h-64 overflow-y-auto p-2 mb-2">
      {messages.length > 0 ? messages.map((msg, i) => (
        <div
          key={i}
          className={`mb-2 ${msg.role === "user" ? "text-right" : "text-left"}`}
        >
          <div
            className={`inline-block p-2 rounded bg-secondary text-sm ai-content ${
              msg.role === "assistant" && "w-full"
            }`}
            dangerouslySetInnerHTML={{ __html: msg.content ?? "No response!" }}
          />
        </div>
      )) : <p className="flex justify-center items-center h-full text-muted-foreground">Your messages will be displayed here</p>}
      <div ref={messagesEndRef} />
    </div>
  );
}
