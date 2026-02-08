"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Plus,
  Lightbulb,
  Paperclip,
  Image as ImageIcon,
  FileCode,
  ChevronDown,
  Check,
  Sparkles,
  Zap,
  Brain,
  Bolt,
  Hash,
  PenTool,
  RotateCcw,
  Copy,
  Wand2,
  AlignLeft,
} from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { RayBackground } from "./ray-background";

// TYPES

// TYPES
type StudioMode = "generation" | "refactor";
type ContentType = "blog" | "short" | "email" | "social";
type ContentTone = "formal" | "casual" | "interactive" | "persuasive";
type RefactorAction =
  | "fix_grammar"
  | "rewrite_pro"
  | "make_engaging"
  | "summarize"
  | "shorten"
  | "expand"
  | "change_tone"
  | "seo_optimize";

// UI COMPONENTS

function CreditsDisplay({ credits }: { credits: number }) {
  const isLow = credits < 5;
  return (
    <div
      className={`absolute top-5 right-5 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all duration-300 ${
        isLow
          ? "bg-orange-500/10 text-orange-400 border-orange-500/20"
          : "bg-blue-500/10 text-blue-400 border-blue-500/20"
      }`}
    >
      <Zap className="size-3.5 fill-current" />
      <span>{credits} credits left</span>
    </div>
  );
}

function ModeSwitcher({
  mode,
  setMode,
}: {
  mode: StudioMode;
  setMode: (m: StudioMode) => void;
}) {
  return (
    <div className="flex bg-[#1a1a1e] p-1 rounded-lg border border-white/10 mb-6 w-fit mx-auto relative z-20 shadow-lg">
      <button
        onClick={() => setMode("generation")}
        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
          mode === "generation"
            ? "bg-[#2b2b30] text-white shadow-sm ring-1 ring-white/10"
            : "text-[#8a8a8f] hover:text-white hover:bg-white/5"
        }`}
      >
        <PenTool className="size-4" />
        Generation
      </button>
      <button
        onClick={() => setMode("refactor")}
        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
          mode === "refactor"
            ? "bg-[#2b2b30] text-white shadow-sm ring-1 ring-white/10"
            : "text-[#8a8a8f] hover:text-white hover:bg-white/5"
        }`}
      >
        <RotateCcw className="size-4" />
        Refactor
      </button>
    </div>
  );
}

// CONTENT TYPE SELECTOR
function ContentTypeSelector({
  selectedType,
  setType,
}: {
  selectedType: ContentType;
  setType: (t: ContentType) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const types: { id: ContentType; label: string; icon: React.ReactNode }[] = [
    {
      id: "blog",
      label: "Blog Article",
      icon: <PenTool className="size-4 text-blue-400" />,
    },
    {
      id: "short",
      label: "Short Content",
      icon: <Zap className="size-4 text-orange-400" />,
    },
    {
      id: "email",
      label: "Email",
      icon: <Sparkles className="size-4 text-green-400" />,
    },
    {
      id: "social",
      label: "Social Post",
      icon: <Hash className="size-4 text-purple-400" />,
    },
  ];

  const selected = types.find((t) => t.id === selectedType) || types[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 text-[#8a8a8f] hover:text-white hover:bg-white/5 active:scale-95"
      >
        {selected.icon}
        <span>{selected.label}</span>
        <ChevronDown
          className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute bottom-full left-0 mb-2 z-50 min-w-[200px] bg-[#1a1a1e]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="p-1.5">
              <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#5a5a5f]">
                Content Type
              </div>
              {types.map((type) => (
                <button
                  key={type.id}
                  onClick={() => {
                    setType(type.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-all duration-150 ${
                    selectedType === type.id
                      ? "bg-white/10 text-white"
                      : "text-[#a0a0a5] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex-shrink-0">{type.icon}</div>
                  <span className="text-sm font-medium">{type.label}</span>
                  {selectedType === type.id && (
                    <Check className="size-4 text-blue-400 ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// TONE SELECTOR
function ToneSelector({
  selectedTone,
  setTone,
}: {
  selectedTone: ContentTone;
  setTone: (t: ContentTone) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const tones: { id: ContentTone; label: string; icon: React.ReactNode }[] = [
    {
      id: "formal",
      label: "Formal",
      icon: <AlignLeft className="size-4 text-slate-400" />,
    },
    {
      id: "casual",
      label: "Casual",
      icon: <Sparkles className="size-4 text-yellow-400" />,
    },
    {
      id: "interactive",
      label: "Interactive",
      icon: <Zap className="size-4 text-blue-400" />,
    },
    {
      id: "persuasive",
      label: "Persuasive",
      icon: <Wand2 className="size-4 text-purple-400" />,
    },
  ];

  const selected = tones.find((t) => t.id === selectedTone) || tones[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-[#6a6a6f] hover:text-white hover:bg-white/5 transition-all duration-200 active:scale-95"
      >
        {selected.icon}
        <span className="hidden sm:inline">{selected.label}</span>
        <ChevronDown
          className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute bottom-full right-0 mb-2 z-50 min-w-[180px] bg-[#1a1a1e]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="p-1.5">
              <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#5a5a5f]">
                Select Tone
              </div>
              {tones.map((tone) => (
                <button
                  key={tone.id}
                  onClick={() => {
                    setTone(tone.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-all duration-150 ${
                    selectedTone === tone.id
                      ? "bg-white/10 text-white"
                      : "text-[#a0a0a5] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex-shrink-0">{tone.icon}</div>
                  <span className="text-sm font-medium">{tone.label}</span>
                  {selectedTone === tone.id && (
                    <Check className="size-4 text-blue-400 ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// REFACTOR ACTION SELECTOR
function RefactorActionSelector({
  selectedActions,
  toggleAction,
}: {
  selectedActions: RefactorAction[];
  toggleAction: (a: RefactorAction) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const actions: { id: RefactorAction; label: string }[] = [
    { id: "fix_grammar", label: "Fix Grammar" },
    { id: "rewrite_pro", label: "Rewrite Professional" },
    { id: "make_engaging", label: "Make Engaging" },
    { id: "summarize", label: "Summarize" },
    { id: "shorten", label: "Shorten" },
    { id: "expand", label: "Expand" },
    { id: "change_tone", label: "Change Tone" },
    { id: "seo_optimize", label: "SEO Optimize" },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 text-[#8a8a8f] hover:text-white hover:bg-white/5 active:scale-95"
      >
        <Wand2 className="size-4 text-purple-400" />
        <span>
          {selectedActions.length > 0
            ? `${selectedActions.length} Actions`
            : "Select Actions"}
        </span>
        <ChevronDown
          className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute bottom-full left-0 mb-2 z-50 min-w-[220px] bg-[#1a1a1e]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="p-1.5">
              <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#5a5a5f]">
                Refactor Actions
              </div>
              {actions.map((action) => {
                const isSelected = selectedActions.includes(action.id);
                return (
                  <button
                    key={action.id}
                    onClick={() => toggleAction(action.id)}
                    className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-all duration-150 ${
                      isSelected
                        ? "bg-purple-500/20 text-purple-300"
                        : "text-[#a0a0a5] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="text-sm font-medium">{action.label}</span>
                    {isSelected && (
                      <Check className="size-4 text-purple-400 ml-auto" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// CHAT INPUT
function ChatInput({
  onSend,
  placeholder,
  mode,
  type,
  setType,
  tone,
  setTone,
  selectedActions,
  toggleAction,
}: {
  onSend?: (message: string) => void;
  placeholder?: string;
  mode: StudioMode;
  type: ContentType;
  setType: (t: ContentType) => void;
  tone: ContentTone;
  setTone: (t: ContentTone) => void;
  selectedActions: RefactorAction[];
  toggleAction: (a: RefactorAction) => void;
}) {
  const [message, setMessage] = useState("");
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [message]);

  const handleSubmit = async () => {
    if (!message.trim()) return;
    onSend?.(message);
    setMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Dynamic values
  const defaultPlaceholder =
    mode === "generation"
      ? "Describe the content you want to generate..."
      : "Paste your content to improve...";
  const finalPlaceholder = placeholder || defaultPlaceholder;

  const buttonText =
    mode === "generation" ? "Generate Content" : "Improve Content";
  const ButtonIcon = mode === "generation" ? Sparkles : Wand2;

  return (
    <div className="relative w-full max-w-[680px] mx-auto">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-white/[0.08] to-transparent pointer-events-none" />
      <div className="relative rounded-2xl bg-[#1e1e22] ring-1 ring-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_2px_20px_rgba(0,0,0,0.4)]">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={finalPlaceholder}
            className="w-full resize-none bg-transparent text-[15px] text-white placeholder-[#5a5a5f] px-5 pt-5 pb-3 focus:outline-none min-h-[80px] max-h-[200px]"
            style={{ height: "80px" }}
          />
        </div>

        <div className="flex items-center justify-between px-3 pb-3 pt-1">
          <div className="flex items-center gap-1">
            {/* <div className="relative">
              <button
                onClick={() => setShowAttachMenu(!showAttachMenu)}
                className="flex items-center justify-center size-8 rounded-full bg-white/[0.08] hover:bg-white/[0.12] text-[#8a8a8f] hover:text-white transition-all duration-200 active:scale-95"
              >
                <Plus
                  className={`size-4 transition-transform duration-200 ${showAttachMenu ? "rotate-45" : ""}`}
                />
              </button>

              {showAttachMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowAttachMenu(false)}
                  />
                  <div className="absolute bottom-full left-0 mb-2 z-50 bg-[#1a1a1e]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <div className="p-1.5 min-w-[180px]">
                      {[
                        {
                          icon: <Paperclip className="size-4" />,
                          label: "Upload file",
                        },
                        {
                          icon: <ImageIcon className="size-4" />,
                          label: "Add image",
                        },
                        {
                          icon: <FileCode className="size-4" />,
                          label: "Import code",
                        },
                      ].map((item, i) => (
                        <button
                          key={i}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[#a0a0a5] hover:bg-white/5 hover:text-white transition-all duration-150"
                        >
                          {item.icon}
                          <span className="text-sm">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div> */}

            {/* Replaces ModelSelector */}
            {mode === "generation" ? (
              <ContentTypeSelector selectedType={type} setType={setType} />
            ) : (
              <RefactorActionSelector
                selectedActions={selectedActions}
                toggleAction={toggleAction}
              />
            )}
          </div>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            {/* Replaces Plan Button */}
            {mode === "generation" && (
              <ToneSelector selectedTone={tone} setTone={setTone} />
            )}

            <button
              onClick={handleSubmit}
              disabled={!message.trim()}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 shadow-lg ${
                mode === "generation"
                  ? "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20"
                  : "bg-purple-600 hover:bg-purple-500 shadow-purple-500/20"
              }`}
            >
              <span className="hidden sm:inline">{buttonText}</span>
              <ButtonIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ANNOUNCEMENT BADGE COMPONENT
function AnnouncementBadge({
  text,
  href = "#",
}: {
  text: string;
  href?: string;
}) {
  const content = (
    <>
      <span
        className="absolute top-0 left-0 right-0 h-1/2 pointer-events-none opacity-70 mix-blend-overlay"
        style={{
          background:
            "radial-gradient(ellipse at center top, rgba(255, 255, 255, 0.15) 0%, transparent 70%)",
        }}
      />
      <span
        className="absolute -top-px left-1/2 -translate-x-1/2 h-[2px] w-[100px] opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(37, 119, 255, 0.8) 20%, rgba(126, 93, 225, 0.8) 50%, rgba(59, 130, 246, 0.8) 80%, transparent 100%)",
          filter: "blur(0.5px)",
        }}
      />
      <Bolt className="size-4 relative z-10 text-white" />
      <span className="relative z-10 text-white font-medium">{text}</span>
    </>
  );

  const className =
    "relative inline-flex items-center gap-2 px-5 py-2 min-h-[40px] rounded-full text-sm overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer";
  const style = {
    background:
      "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
    backdropFilter: "blur(20px) saturate(140%)",
    boxShadow:
      "inset 0 1px rgba(255,255,255,0.2), inset 0 -1px rgba(0,0,0,0.1), 0 8px 32px -8px rgba(0,0,0,0.1), 0 0 0 1px rgba(255,255,255,0.08)",
  };

  return href !== "#" ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={style}
    >
      {content}
    </a>
  ) : (
    <button className={className} style={style}>
      {content}
    </button>
  );
}

// MAIN BOLT CHAT COMPONENT
interface BoltChatProps {
  title?: string;
  subtitle?: string;
  announcementText?: string;
  announcementHref?: string;
  placeholder?: string;
  onSend?: (message: string) => void;
}

export function BoltStyleChat({
  title = "AI Content",
  subtitle = "Generate, rewrite and optimize content using AI.",
  announcementText = "New: Content Studio V2",
  announcementHref = "#",
  placeholder,
  onSend,
}: BoltChatProps) {
  const router = useRouter(); // Use App Router

  // Global State
  const [mode, setMode] = useState<StudioMode>("generation");
  const [credits, setCredits] = useState(18);

  // Generation State
  const [type, setType] = useState<ContentType>("blog");
  const [tone, setTone] = useState<ContentTone>("formal");

  // Refactor State
  const [selectedActions, setSelectedActions] = useState<RefactorAction[]>([]);

  const handleToggleAction = (action: RefactorAction) => {
    if (selectedActions.includes(action)) {
      setSelectedActions(selectedActions.filter((a) => a !== action));
    } else {
      setSelectedActions([...selectedActions, action]);
    }
  };

  const handleSend = (message: string) => {
    if (credits <= 0) return;
    setCredits((prev) => Math.max(0, prev - 1));

    // Redirect to loading page instead of local generation
    const params = new URLSearchParams();
    params.set("prompt", message);

    if (mode === "generation") {
      params.set("type", type);
      params.set("tone", tone);
      router.push(`/generate-content-loading?${params.toString()}`);
    } else {
      params.set("actions", selectedActions.join(","));
      router.push(`/refactor-content-loading?${params.toString()}`);
    }

    onSend?.(message);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full overflow-hidden bg-[#0f0f0f] font-sans">
      <RayBackground />

      {/* <CreditsDisplay credits={credits} /> */}
      <CreditsDisplay credits={credits} />

      <div className="absolute top-[70px] z-20">
        {/* <AnnouncementBadge text={announcementText} href={announcementHref} /> */}
      </div>

      {/* Content container */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-4xl mx-auto px-4 mt-20 sm:mt-0 min-h-[60vh]">
        {/* Title section */}
        <div className="text-center mb-8 animate-in fade-in zoom-in duration-500">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-2">
            {title}{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent italic">
              Studio
            </span>
          </h1>
          <p className="text-base font-medium sm:text-lg text-[#8a8a8f]">
            {subtitle}
          </p>
        </div>

        <ModeSwitcher mode={mode} setMode={setMode} />

        {/* Chat input */}
        <div className="w-full max-w-[700px] mb-6 sm:mb-8">
          <ChatInput
            placeholder={placeholder}
            onSend={handleSend}
            mode={mode}
            type={type}
            setType={setType}
            tone={tone}
            setTone={setTone}
            selectedActions={selectedActions}
            toggleAction={handleToggleAction}
          />
        </div>

        {/* Output Panel removed - handled by workspace pages now */}
      </div>
    </div>
  );
}
