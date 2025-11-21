import OpenAI from "npm:openai";
import { Pinecone } from "npm:@pinecone-database/pinecone@^2.0.0";

export const openai = new OpenAI({
  apiKey: Deno.env.get("OPENAI_API_KEY"),
});

export const pinecone = new Pinecone({
  apiKey: Deno.env.get("PINECONE_API_KEY")!,
});
