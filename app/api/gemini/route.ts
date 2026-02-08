import { generateText } from "@/utils/gemini";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { prompt, type } = await req.json();

    const result = await generateText({
      prompt,
      type: type || "blog",
    });

    return NextResponse.json({
      success: true,
      mode: "generate",
      prompt,
      result,
      meta: {
        model: "gemini-1.5-flash",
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
