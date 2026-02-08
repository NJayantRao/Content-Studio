"use client";

import React, { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LoadingScreen } from "@/components/ui/loading-screen";
import axios from "axios";

export default function RefactorContentLoadingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const prompt = searchParams.get("prompt") || "";
  const actionsParam = searchParams.get("actions") || "";
  const actionArray = actionsParam ? actionsParam.split(",") : [];

  useEffect(() => {
    const refactorContent = async () => {
      try {
        const res = await axios.post("/api/refactor", {
          prompt,
          actions: actionArray,
        });

        const data = res.data;
        if (!data.success) throw new Error(data.message);

        const params = new URLSearchParams();
        params.set("prompt", data.prompt);
        params.set("result", data.result);
        params.set("actions", actionArray.join(","));

        router.push(`/refactor-content?${params.toString()}`);
      } catch (err) {
        console.error("Refactor error:", err);
        router.push("/");
      }
    };

    refactorContent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
