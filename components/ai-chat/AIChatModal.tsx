"use client";

import { useState } from "react";

import useAIChat from "@/hooks/useAIChat";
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
  const [open, setOpen] = useState(false);
  const {
    messages,
    fetchMessages,
    sendMessage,
    resetMessages,
    loading,
    initialLoading,
  } = useAIChat();

  const handleOpenChange = async (value: boolean) => {
    setOpen(value);

    if (value) {
      await fetchMessages();
    } else {
      resetMessages();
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
          {initialLoading ? (
            <div className="p-4 h-64 flex items-center justify-center text-center animate-pulse">
              Loading previous messages...
            </div>
          ) : (
            <>
              <AIChatMessages messages={messages} />
              <AIChatInput onSubmit={sendMessage} loading={loading} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
