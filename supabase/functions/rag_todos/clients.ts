import OpenAI from "npm:openai";
import { Pinecone } from "npm:@pinecone-database/pinecone@^2.0.0";
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

export const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

export const openai = new OpenAI({
  apiKey: Deno.env.get("OPENAI_API_KEY"),
});

export const pinecone = new Pinecone({
  apiKey: Deno.env.get("PINECONE_API_KEY")!,
});
