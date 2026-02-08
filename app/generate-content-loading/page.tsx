"use client";

import React, { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LoadingScreen } from "@/components/ui/loading-screen";
import axios from "axios";

export default function GenerateContentLoadingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const prompt = searchParams.get("prompt") || "";
  const type = searchParams.get("type") || "blog";
  const tone = searchParams.get("tone") || "formal";

  useEffect(() => {
    const generateContent = async () => {
      try {
        const res = await axios.post("/api/gemini", {
          prompt,
          type,
        });

        const data = res.data;
        if (!data.success) throw new Error(data.message);

        const params = new URLSearchParams();
        params.set("prompt", data.prompt);
        params.set("result", data.result);
        params.set("type", type);
        params.set("tone", tone);

        router.push(`/generate-content?${params.toString()}`);
      } catch (err) {
        console.error("Generation error:", err);
        router.push("/");
      }
    };

    generateContent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <LoadingScreen
      title="Generating your content..."
      subtitle="AI is writing based on your prompt"
      promptDescription="Your prompt"
      prompt={prompt}
      rotatingMessages={[
        "Understanding your request...",
        "Planning structure...",
        "Writing content...",
        "Finalizing output...",
      ]}
    />
  );
}
