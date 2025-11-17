import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

import OpenAI from "npm:openai";

export const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

export const openai = new OpenAI({
  apiKey: Deno.env.get("OPENAI_API_KEY"),
});

