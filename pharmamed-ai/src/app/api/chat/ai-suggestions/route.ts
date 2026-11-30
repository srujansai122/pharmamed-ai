
import connectDb from "@/config/db";
import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    await connectDb();

    const { message, role } = await req.json();

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid message" },
        { status: 400 }
      );
    }

    const systemPrompt =
      role === "user"
        ? `You generate short chat replies for a customer in a medicine delivery app.
           The customer is replying to a delivery boy.
           ${message} is the last replied message
           Generate exactly 3 natural, relevant replies.
           Each reply must be 2-8 words.
           Return ONLY a JSON array of 3 strings.`
        : `You generate short chat replies for a delivery boy in a medicine delivery app.
           The delivery boy is replying to a customer.
           ${message} is the last replied message
           Generate exactly 3 natural, relevant replies.
           Each reply must be 2-8 words.
           Return ONLY a JSON array of 3 strings.`;

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: message.trim(),
        },
      ],
      temperature: 0.5,
      max_tokens: 500,
    });

    const aiMessage =
      completion.choices[0]?.message?.content || "[]";

    let suggestions: string[] = [];

    try {
      const parsed = JSON.parse(aiMessage);

      if (Array.isArray(parsed)) {
        suggestions = parsed
          .filter(
            (item): item is string =>
              typeof item === "string" && item.trim().length > 0
          )
          .slice(0, 3);
      }
    } catch (error) {
      console.error("AI response parsing error:", aiMessage);
    }

    console.log(suggestions)
    return NextResponse.json(
      {
        success: true,
        suggestions,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("AI chat suggestions error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to generate chat suggestions.",
      },
      { status: 500 }
    );
  }
}


