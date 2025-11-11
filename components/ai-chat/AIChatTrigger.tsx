import { Bot } from "lucide-react";

interface IAIChatTriggerProps {
  onClick?: () => void;
}

export default function AIChatTrigger({ onClick }: IAIChatTriggerProps) {
  return (
    <div
      title="Chat with AI"
      className="p-3 rounded-full cursor-pointer bg-secondary text-secondary-foreground hover:bg-secondary/80"
      onClick={onClick}
    >
      <Bot className="w-8 h-8" />
    </div>
  );
}
