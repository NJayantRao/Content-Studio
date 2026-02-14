import { generateText } from "@/utils/gemini";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { prompt, actions } = await req.json();

    // fallback safety
    const safeActions: string[] = actions?.length ? actions : ["rewrite_pro"];

    // Map refactor actions → generation types (for token limits)
    const ACTION_MAP: Record<string, string> = {
      fix_grammar: "rewrite",
      rewrite_pro: "rewrite",
      make_engaging: "rewrite",
      summarize: "summary",
      shorten: "summary",
      expand: "blog",
      change_tone: "rewrite",
      seo_optimize: "rewrite",
    };

    const primaryAction = safeActions[0];
    const aiType = ACTION_MAP[primaryAction] || "rewrite";

    // Human-readable instructions for the AI
    const ACTION_DESCRIPTIONS: Record<string, string> = {
      fix_grammar: "Fix grammar, spelling, and punctuation.",
      rewrite_pro: "Rewrite in a professional and polished tone.",
      make_engaging: "Make the text more engaging and readable.",
      summarize: "Make the text shorter and remove repetition.",
      shorten: "Condense the content while keeping key ideas.",
      expand: "Expand the content with more detail and clarity.",
      change_tone: "Adjust the tone to be more formal and polished.",
      seo_optimize: "Optimize for SEO using clear structure and natural keywords.",
    };

    const actionInstructions = safeActions
      .map((a: string) => ACTION_DESCRIPTIONS[a] || "")
      .join("\n");

    const systemInstruction = `
You are a professional content editor.

Your task is to IMPROVE and REWRITE the text based on these instructions:
${actionInstructions}

Strict rules:
- Output ONLY the final improved version.
- No explanations or suggestions.
- No headings or extra commentary.
- The result must read like finished publish-ready content.
`;

    const finalPrompt = `
${systemInstruction}

TEXT TO IMPROVE:
${prompt}
`;

    const result = await generateText({
      prompt: finalPrompt,
      type: aiType,
    });

    return NextResponse.json({
      success: true,
      mode: "refactor",
      prompt,
      result,
      meta: {
        model: "gemini-3-flash-preview",
        actions: safeActions,
        createdAt: new Date().toISOString(),
      },
    });

  } catch (error: any) {
    console.error("REFACTOR API ERROR:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
