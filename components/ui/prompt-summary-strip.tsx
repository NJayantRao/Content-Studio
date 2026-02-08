"use client";

import React, { useState } from "react";
import { ChevronDown, AlignLeft } from "lucide-react";

export function PromptSummaryStrip({ prompt }: { prompt: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="w-full border-b border-white/10 bg-[#1e1e22]/50 backdrop-blur-md">
            <div className="max-w-4xl mx-auto px-4">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex items-center justify-between py-3 text-xs text-[#8a8a8f] hover:text-white transition-colors"
                >
                    <div className="flex items-center gap-2">
                        <AlignLeft className="size-3.5" />
                        <span className="font-medium uppercase tracking-wider text-[10px]">Prompt Used</span>
                        {!isOpen && (
                            <span className="text-[#5a5a5f] truncate max-w-[300px] sm:max-w-[500px]">
                                — {prompt}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-1 group">
                        <span className="text-[10px] font-medium group-hover:text-blue-300 transition-colors">
                            {isOpen ? "Hide" : "Show"}
                        </span>
                        <ChevronDown
                            className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        />
                    </div>
                </button>

                <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[200px] opacity-100 pb-4" : "max-h-0 opacity-0"
                        }`}
                >
                    <div className="p-3 bg-black/20 rounded-lg border border-white/5 text-sm text-[#e0e0e5] leading-relaxed">
                        {prompt}
                    </div>
                </div>
            </div>
        </div>
    );
}
