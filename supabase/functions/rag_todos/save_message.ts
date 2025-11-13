import { supabase } from "@/clients.ts";

export default async function saveChatMessage(
  userId: string,
  role: "user" | "assistant",
  content: string
) {
  const { error } = await supabase.from("chat_messages").insert({
    user_id: userId,
    role,
    content,
  });

  if (error) {
    throw new Error(`Failed to save chat message: ${error.message}`);
  }
}
