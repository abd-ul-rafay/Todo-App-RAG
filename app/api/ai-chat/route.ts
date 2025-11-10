import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, user_id, conversation = [] } = body;

    if (!query || !user_id) {
      return NextResponse.json(
        { error: "Missing query or user_id" },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://nxemgbidfyxmmpuvwrai.supabase.co/functions/v1/rag_todos",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ query, user_id, conversation }),
      }
    );

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to fetch AI response" },
      { status: 500 }
    );
  }
}
