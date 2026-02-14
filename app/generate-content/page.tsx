"use client";

import React, { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { RayBackground } from "@/components/ui/ray-background";
import { PromptSummaryStrip } from "@/components/ui/prompt-summary-strip";
import { RotateCcw, Copy, Check, ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";

function GenerateContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const prompt = searchParams.get("prompt") || "";
  const result = searchParams.get("result") || "";
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#0f0f0f] font-sans flex flex-col">
      <RayBackground />

      {/* Top Navigation / Summary */}
      <div className="z-10 relative">
        <div className="bg-[#1a1a1e] border-b border-white/10 px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => router.push('/')}
            className="text-xs font-medium text-[#8a8a8f] hover:text-white flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back to Studio
          </button>
          <div className="text-sm font-bold text-white">Generation Result</div>
          <div className="w-[80px]"></div> {/* Spacer */}
        </div>
        <PromptSummaryStrip prompt={prompt} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto z-10 p-4 sm:p-8">
        <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="bg-[#1e1e22]/80 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden shadow-2xl ring-1 ring-white/5 min-h-[60vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-xs font-medium text-blue-300 uppercase tracking-wider">AI Generated Content</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 text-[#a0a0a5] hover:text-white transition-all border border-white/5"
                >
                  {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="p-1.5 text-[#a0a0a5] hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  title="Regenerate"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Editor / Content */}
            <div className="p-8 text-base leading-relaxed text-[#e0e0e5] font-sans whitespace-pre-wrap flex-1">
             <ReactMarkdown>{result}</ReactMarkdown> 
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GenerateContentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center text-white">Loading...</div>}>
      <GenerateContent />
    </Suspense>
  );
}
