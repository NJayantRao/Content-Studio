"use client";

import React, { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LoadingScreen } from "@/components/ui/loading-screen";
import axios from "axios";

function LoadingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt") || "";
  const type = searchParams.get("type");
  const tone = searchParams.get("tone");

 useEffect(() => {
  const generateContent = async () => {
    try {
      const res = await axios.post("/api/gemini", {
        prompt,
        type,
        tone,
      });

      const data = res.data;
      if (!data.success) throw new Error(data.message);

      const params = new URLSearchParams();
      params.set("prompt", data.prompt);
      params.set("result", data.result);
      if (type) params.set("type", type);
      if (tone) params.set("tone", tone);

      router.push(`/generate-content?${params.toString()}`);
    } catch (err) {
      console.error("Generation error:", err);
      router.push("/");
    }
  };

  generateContent();
}, [router, prompt, type, tone]);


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

export default function GenerateContentLoadingPage() {
  return (
    <Suspense fallback={
      <LoadingScreen
        title="Generating your content..."
        subtitle="AI is writing based on your prompt"
        promptDescription="Your prompt"
        prompt=""
        rotatingMessages={[]}
      />
    }>
      <LoadingContent />
    </Suspense>
  );
}
