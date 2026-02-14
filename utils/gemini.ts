import { GoogleGenAI } from "@google/genai";
import { AI_LIMITS, HARD_MAX_OUTPUT } from "../config/aiLimits";
import { PROMPT_TEMPLATES } from "../config/template";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

type GenerateOptions = {
  type: string;   // blog | rewrite | summary etc
  prompt: string;
};

export async function generateText({ type, prompt }: GenerateOptions) {

  // 1️⃣ Validate feature type (security check)
  const maxTokens = AI_LIMITS[type];
  if (!maxTokens) {
    throw new Error("Invalid generation type");
  }

  // 2️⃣ Apply HARD safety cap
  const safeMaxTokens = Math.min(maxTokens, HARD_MAX_OUTPUT);

  // 3️⃣ Get prompt template
  const templateFn = PROMPT_TEMPLATES[type];
  if (!templateFn) {
    throw new Error("Prompt template missing");
  }

  const finalPrompt = templateFn(prompt);

  // 4️⃣ Call Gemini with output limit
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",   // cheaper & stable
    contents: finalPrompt,

    config: {
      maxOutputTokens: safeMaxTokens, // ⭐ OUTPUT LIMIT APPLIED
      temperature: 0.7,
    }
  });

  // 5️⃣ Return generated text
  const text =
  response.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response";

return text;
}
