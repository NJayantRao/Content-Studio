"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Wand2 } from "lucide-react";
import { RayBackground } from "./ray-background";

interface LoadingScreenProps {
    title: string;
    subtitle: string;
    promptDescription: string;
    prompt: string;
    rotatingMessages: string[];
}

export function LoadingScreen({
    title,
    subtitle,
    promptDescription,
    prompt,
    rotatingMessages,
}: LoadingScreenProps) {
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentMessageIndex((prev) => (prev + 1) % rotatingMessages.length);
        }, 2000);
        return () => clearInterval(interval);
    }, [rotatingMessages.length]);

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen w-full overflow-hidden bg-[#0f0f0f] font-sans">
            <RayBackground />

            <div className="relative z-10 w-full max-w-lg px-4 flex flex-col items-center animate-in fade-in zoom-in duration-500">

                {/* Animated Loader */}
                <div className="relative mb-8">
                    <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full animate-pulse" />
                    <div className="relative bg-[#1e1e22] border border-white/10 p-4 rounded-full shadow-2xl">
                        <Sparkles className="size-8 text-blue-400 animate-spin-slow duration-[3000ms]" />
                    </div>
                </div>

                {/* Title & Subtitle */}
                <h1 className="text-2xl sm:text-3xl font-bold text-white text-center mb-2">
                    {title}
                </h1>
                <p className="text-[#8a8a8f] text-center mb-8">
                    {subtitle}
                </p>

                {/* Prompt Card */}
                <div className="w-full bg-[#1e1e22]/80 backdrop-blur-md rounded-xl border border-white/10 p-5 shadow-2xl ring-1 ring-white/5 mb-8">
                    <div className="text-[10px] font-bold text-[#5a5a5f] uppercase tracking-wider mb-2">
                        {promptDescription}
                    </div>
                    <div className="text-[#e0e0e5] text-sm leading-relaxed max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                        {prompt}
                    </div>
                </div>

                {/* Status Messages */}
                <div className="h-6 overflow-hidden relative w-full text-center">
                    {rotatingMessages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`absolute inset-0 w-full transition-all duration-500 transform ${idx === currentMessageIndex
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-4"
                                }`}
                        >
                            <span className="text-sm font-medium text-blue-300 flex items-center justify-center gap-2">
                                <Wand2 className="size-3.5 animate-pulse" />
                                {msg}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
