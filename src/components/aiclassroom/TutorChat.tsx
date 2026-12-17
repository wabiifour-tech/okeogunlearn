"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Send, Sparkles, X } from "lucide-react";

type Turn = { role: "STUDENT" | "TUTOR"; content: string };

/**
 * The AI tutor — a separate capability inside the lesson experience.
 * Questions are answered strictly from the lesson's verified notes (with a
 * transparent fallback notice when the LLM gateway is unavailable). The
 * server enforces entitlement, daily quotas and provider choice.
 */
export function TutorChat({
  lessonId,
  initialHistory,
  enabled,
  onClose,
}: {
  lessonId: string;
  initialHistory: Turn[];
  enabled: boolean;
  onClose: () => void;
}) {
  const [history, setHistory] = useState<Turn[]>(initialHistory);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [history, pending]);

  const ask = async () => {
    const q = input.trim();
    if (!q || pending) return;
    setError(null);
    setPending(true);
    setInput("");
    setHistory((h) => [...h, { role: "STUDENT", content: q }]);
    try {
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId, question: q }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "The tutor is unavailable right now.");
        setHistory((h) => h.slice(0, -1)); // remove optimistic question
      } else {
        setHistory(data.history ?? [...history, { role: "STUDENT", content: q }, { role: "TUTOR", content: data.answer }]);
        setRemaining(data.remainingToday ?? null);
      }
    } catch {
      setError("Network problem — please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <p className="flex items-center gap-2 font-display text-sm font-bold text-navy">
          <Sparkles size={16} className="text-teal-brand" /> AI Tutor
          <span className="badge !bg-slate-100 !text-slate-500">answers from your lesson notes</span>
        </p>
        <button onClick={onClose} aria-label="Close tutor" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy">
          <X size={18} />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {history.length === 0 && (
          <div className="rounded-xl bg-cream p-4 text-sm leading-relaxed text-slate-600">
            <p className="flex items-center gap-2 font-semibold text-navy"><BookOpen size={15} /> Ask about this lesson</p>
            <p className="mt-2">
              Try: <em>&ldquo;Explain the second law of indices again&rdquo;</em>, <em>&ldquo;Give me another example&rdquo;</em>, or
              <em> &ldquo;Why does the base have to match?&rdquo;</em>
            </p>
            <p className="mt-2 text-xs text-slate-400">The tutor answers only from this lesson&rsquo;s verified notes — anything beyond that, it will point you to your instructor.</p>
          </div>
        )}
        {history.map((t, i) => (
          <div key={i} className={`flex ${t.role === "STUDENT" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                t.role === "STUDENT" ? "bg-navy text-white" : "bg-cream text-slate-700"
              }`}
            >
              {t.content}
            </div>
          </div>
        ))}
        {pending && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-cream px-4 py-2.5 text-sm text-slate-500">Thinking…</div>
          </div>
        )}
        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      </div>

      <div className="border-t border-slate-200 p-3">
        {enabled ? (
          <>
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    ask();
                  }
                }}
                placeholder="Ask the tutor about this lesson…"
                maxLength={600}
                className="input flex-1 !py-2.5 text-sm"
                disabled={pending}
              />
              <button onClick={ask} disabled={pending || input.trim().length < 4} className="btn-primary !px-4 !py-2.5 disabled:opacity-40" aria-label="Send question">
                <Send size={16} />
              </button>
            </div>
            {remaining !== null && <p className="mt-1.5 text-[11px] text-slate-400">{remaining} tutor questions left today</p>}
          </>
        ) : (
          <p className="text-xs text-slate-400">The AI tutor is currently disabled by the school. Your instructor and the lesson notes are always available.</p>
        )}
      </div>
    </div>
  );
}
