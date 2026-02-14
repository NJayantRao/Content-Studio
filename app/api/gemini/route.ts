import { generateText } from "@/utils/gemini";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { prompt, type } = await req.json();

    // 🔥 normalize frontend types → AI types
    const TYPE_MAP: Record<string, string> = {
      blog: "blog",
      short: "short_content",
      email: "email",
      social: "social_post",
    };

    const normalizedType = TYPE_MAP[type] || "blog";

    const result = await generateText({
      prompt,
      type: normalizedType,
    });

    return NextResponse.json({
      success: true,
      mode: "generate",
      prompt,
      result,
      meta: {
        model: "gemini-3-flash-preview",
        createdAt: new Date().toISOString(),
      },
    });

  } catch (error: any) {
    console.error("API ERROR:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
