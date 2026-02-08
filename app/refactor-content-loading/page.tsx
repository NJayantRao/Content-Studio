"use client";

import React, { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LoadingScreen } from "@/components/ui/loading-screen";
import axios from "axios";

function LoadingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt") || "";
  const actions = searchParams.get("actions"); // Comma separated

  useEffect(() => {
  const refactorContent = async () => {
    try {
      const actionArray = actions ? actions.split(",") : [];

      const res = await axios.post("/api/refactor", {
        prompt,
        actions: actionArray,
      });

      const data = res.data;
      if (!data.success) throw new Error(data.message);

      const params = new URLSearchParams();
      params.set("prompt", data.prompt);
      params.set("result", data.result);
      if (actions) params.set("actions", actions);

      router.push(`/refactor-content?${params.toString()}`);
    } catch (err) {
      console.error("Refactor error:", err);
      router.push("/");
    }
  };

  refactorContent();
}, [router, prompt, actions]);

  return (
    <LoadingScreen
      title="Improving your content..."
      subtitle="AI is analyzing and rewriting your text"
      promptDescription="Original content"
      prompt={prompt}
      rotatingMessages={[
        "Checking grammar...",
        "Improving clarity...",
        "Enhancing tone...",
        "Polishing final result...",
      ]}
    />
  );
}

export default function RefactorContentLoadingPage() {
  return (
    <Suspense fallback={
      <LoadingScreen
        title="Improving your content..."
        subtitle="AI is analyzing and rewriting your text"
        promptDescription="Original content"
        prompt=""
        rotatingMessages={[]}
      />
    }>
      <LoadingContent />
    </Suspense>
  );
}
