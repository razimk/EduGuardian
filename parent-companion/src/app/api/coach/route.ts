import { NextResponse } from "next/server";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          text: "I'm not connected to my training brain yet! Ask a parent to add a GROQ_API_KEY to the .env.local file. 🏆",
        },
        { status: 200 }
      );
    }

    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
        messages,
        temperature: 0.7,
        max_tokens: 512,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Groq API error:", response.status, err);
      return NextResponse.json(
        {
          text: "My coaching brain is feeling a bit fuzzy right now. Can you try again in a moment? 🤔",
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return NextResponse.json(
        {
          text: "Hmm, I couldn't find the right coaching advice. Try asking me something else! 😊",
        },
        { status: 200 }
      );
    }

    return NextResponse.json({ text: reply });
  } catch (error) {
    console.error("Coach API route error:", error);
    return NextResponse.json(
      {
        text: "Oops! Something went wrong with my coaching. Please try again later! 🌟",
      },
      { status: 200 }
    );
  }
}
