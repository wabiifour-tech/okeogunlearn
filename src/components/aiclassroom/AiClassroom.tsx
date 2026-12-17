"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import katex from "katex";
import {
  ArrowLeft, ArrowRight, CheckCircle2, Download, Gauge,
  GraduationCap, MessageSquareText, Mic2, Pause, Play, RotateCcw, Volume2, X,
} from "lucide-react";
import type { Scene, TeachingScript } from "@/lib/ai/types";
import { Whiteboard } from "./Whiteboard";
import { TutorChat } from "./TutorChat";
import { useNarration } from "./useNarration";

const SPEEDS = [0.75, 1, 1.25, 1.5] as const;

function sentenceChunks(text: string): string[] {
  const chunks = text.split(/(?<=[.!?;:])\s+/).map((s) => s.trim()).filter(Boolean);
  return chunks.length ? chunks : [text];
}

/**
 * Oke Ogun AI CLASSROOM — integrated lesson playback.
 * Pre-generated teaching script (source of truth: the instructor's verified
 * notes) + device narration + animated whiteboard + inline comprehension
 * checks + the AI tutor drawer. Fully self-contained per lesson.
 */
export function AiClassroom({
  script,
  lessonId,
  courseSlug,
  courseName,
  revisionHref,
  voicePref,
  tutorEnabled,
  narrationAudioUrl,
  initialTutorHistory,
}: {
  script: TeachingScript;
  lessonId: string;
  courseSlug: string;
  courseName: string;
  revisionHref: string;
  voicePref: string;
  tutorEnabled: boolean;
  narrationAudioUrl?: string | null;
  initialTutorHistory: Array<{ role: "STUDENT" | "TUTOR"; content: string }>;
}) {
  const scenes = script.scenes;
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [revealed, setRevealed] = useState(0);
  const [awaitingCheck, setAwaitingCheck] = useState(false);
  const [finished, setFinished] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [tutorOpen, setTutorOpen] = useState(false);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>("");

  const scene: Scene = scenes[Math.min(idx, scenes.length - 1)];
  const narration = useNarration({ voicePref, audioUrl: narrationAudioUrl ?? null });
  const spokenForRef = useRef<string>("");
  const revealTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stepCount = scene.steps?.length ?? 0;

  const clearTimers = useCallback(() => {
    if (revealTimer.current) {
      clearInterval(revealTimer.current);
      revealTimer.current = null;
    }
  }, []);

  const goScene = useCallback((nextIdx: number) => {
    clearTimers();
    setFinished(false);
    setAwaitingCheck(false);
    setRevealed(0);
    setIdx(nextIdx);
    spokenForRef.current = "";
  }, [clearTimers]);

  const handleSceneEnd = useCallback(() => {
    clearTimers();
    if (scene.kind === "check") {
      setAwaitingCheck(true);
      return;
    }
    if (idx + 1 >= scenes.length) {
      setFinished(true);
      setPlaying(false);
      return;
    }
    goScene(idx + 1);
  }, [clearTimers, goScene, idx, scene.kind, scenes.length]);

  // Speak the current scene when it changes (or is replayed / speed changed)
  useEffect(() => {
    if (!started || !playing || finished) return;
    const key = `${idx}:${attempt}`;
    if (spokenForRef.current === key) return;
    spokenForRef.current = key;
    setRevealed(0);
    narration.speak(scene.narration, speed, handleSceneEnd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, playing, idx, attempt, speed, finished]);

  // Progressive whiteboard step reveal
  useEffect(() => {
    if (!started || !playing || finished || awaitingCheck || stepCount === 0) return;
    clearTimers();
    const perStep = Math.max(1200, (scene.seconds * 1000 * 0.8) / Math.max(1, stepCount) / speed);
    revealTimer.current = setInterval(() => {
      setRevealed((r) => {
        if (r >= stepCount) {
          if (revealTimer.current) clearInterval(revealTimer.current);
          return r;
        }
        return r + 1;
      });
    }, perStep);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, playing, idx, attempt, speed, finished, awaitingCheck, stepCount]);

  // NOTE: scene advancing is driven by the narration engine itself (synthesis
  // end event, studio-audio end event, or its internal timed fallback) —
  // no separate timer here, so the classroom can never double-advance.

  const togglePlay = () => {
    if (finished) return;
    if (playing) {
      narration.pause();
      clearTimers();
      setPlaying(false);
    } else {
      // Resume: re-speak the remainder from the current chunk is not possible
      // with the queue model — resuming restarts the scene's narration.
      setPlaying(true);
      setAttempt((a) => a + 1);
    }
  };

  const replayScene = () => {
    clearTimers();
    setRevealed(0);
    setAwaitingCheck(false);
    setAttempt((a) => a + 1);
    setPlaying(true);
  };

  const changeSpeed = (s: number) => {
    setSpeed(s);
    if (started && playing) {
      // Restart current scene narration at the new rate (visuals preserved)
      setAttempt((a) => a + 1);
    }
  };

  const chunks = useMemo(() => sentenceChunks(scene.narration), [scene.narration]);

  const voiceLabel = useMemo(() => {
    const v = narration.voices.find((x) => x.voiceURI === selectedVoiceURI);
    return v ? `${v.name} (${v.lang})` : narration.supported ? `${voicePref} preferred` : "timed captions";
  }, [narration.voices, narration.supported, selectedVoiceURI, voicePref]);

  const effectiveVoice = narration.voices.find((x) => x.voiceURI === selectedVoiceURI)
    ?? narration.voices.find((x) => x.lang.toLowerCase().replace("_", "-").startsWith(voicePref.toLowerCase()))
    ?? null;

  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col bg-navy lg:flex-row">
      {/* ── Board area ── */}
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-5">
        {/* Top bar */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-white/80">
            <GraduationCap size={18} className="text-teal-brand" />
            <span className="text-sm font-bold">Oke Ogun AI CLASSROOM</span>
            <span className="hidden text-xs text-white/50 sm:inline">· {courseName}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTutorOpen((t) => !t)}
              className="flex items-center gap-1.5 rounded-xl border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              <MessageSquareText size={14} /> Tutor
            </button>
            <Link
              href={`/dashboard/courses/${courseSlug}/lessons/${lessonId}`}
              className="flex items-center gap-1.5 rounded-xl border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              <ArrowLeft size={14} /> Lesson
            </Link>
          </div>
        </div>

        {/* Scene stage */}
        <div className="relative flex-1">
          {scene.kind === "title" && !finished && (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-navy via-[#123069] to-[#08A6A6]/40 p-8 text-center text-white">
              <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-teal-brand">AI Classroom</p>
              <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-4xl">{scene.caption}</h1>
              <p className="mt-4 max-w-xl text-sm text-white/70">{chunks[0]}</p>
            </div>
          )}

          {["board", "example", "tip", "concept", "diagram", "summary"].includes(scene.kind) && !finished && (
            <Whiteboard
              scene={scene}
              revealedSteps={Math.max(1, revealed)}
              typingActive={playing}
              speedFactor={speed}
            />
          )}

          {scene.kind === "check" && !finished && scene.check && (
            <div className="flex h-full min-h-[280px] flex-col justify-center rounded-2xl bg-[#f8fafc] p-5 sm:p-7">
              <p className="text-xs font-extrabold uppercase tracking-wider text-blue-brand">{scene.caption}</p>
              <CheckCard
                key={`${idx}:${attempt}`}
                check={scene.check}
                awaiting={awaitingCheck}
                onContinue={() => {
                  if (idx + 1 >= scenes.length) {
                    setFinished(true);
                    setPlaying(false);
                  } else {
                    goScene(idx + 1);
                  }
                }}
              />
            </div>
          )}

          {finished && (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl bg-[#f8fafc] p-8 text-center">
              <CheckCircle2 size={44} className="text-teal-brand" />
              <h2 className="mt-4 font-display text-2xl font-extrabold text-navy">Lesson complete</h2>
              <p className="mt-2 max-w-md text-sm text-slate-600">
                You have finished the AI Classroom session for <b>{script.lessonTitle}</b>. Download the revision
                sheet, try the practice questions, and mark the lesson complete on the lesson page.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={revisionHref} className="btn-primary !px-5 !py-2.5 text-sm">
                  <Download size={16} className="inline" /> Revision sheet
                </a>
                <Link href={`/dashboard/courses/${courseSlug}/lessons/${lessonId}`} className="btn-outline !px-5 !py-2.5 text-sm">
                  Back to lesson
                </Link>
                <Link href="/free-cbt" className="btn-outline !px-5 !py-2.5 text-sm">Practise now</Link>
              </div>
            </div>
          )}

          {/* Start overlay (browsers require a user gesture for audio) */}
          {!started && (
            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-navy/80 backdrop-blur-sm">
              <div className="max-w-md p-6 text-center">
                <Mic2 size={40} className="mx-auto text-teal-brand" />
                <h2 className="mt-4 font-display text-xl font-extrabold text-white">{script.lessonTitle}</h2>
                <p className="mt-2 text-sm text-white/70">
                  Narrated lesson with an animated whiteboard{tutorEnabled ? " and an AI tutor" : ""}. Put your sound on — the classroom speaks in clear English.
                </p>
                <button
                  onClick={() => {
                    setStarted(true);
                    setPlaying(true);
                  }}
                  className="btn-gold mt-5 !px-6 !py-3 text-sm"
                >
                  <Play size={16} className="inline" /> Begin class
                </button>
                <p className="mt-3 text-[11px] text-white/50">Voice: {voiceLabel}</p>
              </div>
            </div>
          )}
        </div>

        {/* Captions */}
        {!finished && started && (
          <div className="mt-3 rounded-2xl bg-white/10 p-3.5 text-white backdrop-blur">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-brand">{scene.caption}</p>
            <p className="mt-1.5 min-h-[2.6em] text-[15px] font-semibold leading-relaxed">
              {chunks.map((c, i) => (
                <span key={i} className={i === narration.spokenChunk ? "bg-teal-brand/30 text-white" : i < narration.spokenChunk || narration.spokenChunk === -1 ? "text-white/95" : "text-white/45"}>
                  {c}{" "}
                </span>
              ))}
            </p>
            {scene.keywords.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {scene.keywords.map((k) => (
                  <span key={k} className="rounded-full bg-gold/90 px-2.5 py-0.5 text-[11px] font-bold text-navy">{k}</span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Tutor drawer ── */}
      <div className={`shrink-0 border-t border-white/10 bg-white lg:border-l lg:border-t-0 ${tutorOpen ? "fixed inset-0 z-40 lg:static lg:z-0 lg:w-[380px]" : "hidden"}`}>
        {tutorOpen && (
          <>
            <button
              className="absolute right-3 top-3 z-50 rounded-full bg-navy p-1.5 text-white lg:hidden"
              onClick={() => setTutorOpen(false)}
              aria-label="Close tutor"
            >
              <X size={16} />
            </button>
            <TutorChat
              lessonId={lessonId}
              enabled={tutorEnabled}
              initialHistory={initialTutorHistory}
              onClose={() => {
                setTutorOpen(false);
              }}
            />
          </>
        )}
      </div>

      {/* ── Control bar ── */}
      {!finished && started && (
        <div className="border-t border-white/10 bg-[#0a1a3f] px-3 py-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <button onClick={togglePlay} className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-brand text-white hover:bg-teal-700" aria-label={playing ? "Pause" : "Play"}>
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button onClick={replayScene} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10" aria-label="Replay scene">
              <RotateCcw size={15} />
            </button>
            <button onClick={() => goScene(Math.max(0, idx - 1))} disabled={idx === 0} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 disabled:opacity-30" aria-label="Previous scene">
              <ArrowLeft size={15} />
            </button>
            <button onClick={() => goScene(Math.min(scenes.length - 1, idx + 1))} disabled={idx >= scenes.length - 1} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 disabled:opacity-30" aria-label="Next scene">
              <ArrowRight size={15} />
            </button>

            {/* Scene scrubber */}
            <div className="flex min-w-[120px] flex-1 items-center gap-1">
              {scenes.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => goScene(i)}
                  className={`h-1.5 flex-1 rounded-full transition-all ${i < idx ? "bg-teal-brand" : i === idx ? "bg-gold" : "bg-white/20"} hover:opacity-80`}
                  aria-label={`Scene ${i + 1}: ${s.kind}`}
                />
              ))}
            </div>

            {/* Voice select */}
            <div className="flex items-center gap-1.5 text-white/70">
              <Volume2 size={14} />
              <select
                value={selectedVoiceURI}
                onChange={(e) => {
                  setSelectedVoiceURI(e.target.value);
                  if (playing) setAttempt((a) => a + 1);
                }}
                className="max-w-[150px] rounded-lg border border-white/20 bg-white/10 px-2 py-1 text-[11px] text-white"
                aria-label="Narration voice"
              >
                <option value="">Auto ({voicePref})</option>
                {narration.voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI} className="text-navy">{v.name} ({v.lang})</option>
                ))}
              </select>
            </div>

            {/* Speed */}
            <div className="flex items-center gap-1 text-white/70">
              <Gauge size={14} />
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  onClick={() => changeSpeed(s)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold ${speed === s ? "bg-teal-brand text-white" : "border border-white/20 text-white/70 hover:bg-white/10"}`}
                >
                  {s}×
                </button>
              ))}
            </div>
          </div>
          <p className="mt-2 text-[10px] text-white/40">
            Scene {idx + 1} of {scenes.length} · narration voice: {effectiveVoice ? `${effectiveVoice.name} (${effectiveVoice.lang})` : voiceLabel} · answers are drawn only from your instructor&rsquo;s verified lesson notes
          </p>
        </div>
      )}
    </div>
  );
}

function CheckCard({
  check,
  awaiting,
  onContinue,
}: {
  check: { question: string; options: string[]; correctIndex: number; explanation: string };
  awaiting: boolean;
  onContinue: () => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const correct = picked === check.correctIndex;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <p className="font-display text-lg font-bold text-navy">Quick check</p>
      <p className="mt-2 text-[15px] text-slate-700" dangerouslySetInnerHTML={{ __html: safeInline(check.question) }} />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {check.options.map((opt, i) => {
          const isCorrect = i === check.correctIndex;
          const isPicked = i === picked;
          return (
            <button
              key={i}
              disabled={answered}
              onClick={() => setPicked(i)}
              className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-left text-sm transition ${
                answered && isCorrect
                  ? "border-teal-brand bg-teal-brand/10 font-semibold text-navy"
                  : answered && isPicked && !isCorrect
                    ? "border-red-300 bg-red-50 text-red-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-brand"
              }`}
            >
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${answered && isCorrect ? "bg-teal-brand text-white" : "bg-slate-100 text-slate-500"}`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span dangerouslySetInnerHTML={{ __html: safeInline(opt) }} />
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={`mt-4 rounded-xl p-4 text-sm ${correct ? "bg-teal-brand/10 text-navy" : "bg-red-50 text-red-700"}`}>
          <p className="font-semibold">{correct ? "Correct!" : "Not quite."}</p>
          <p className="mt-1.5" dangerouslySetInnerHTML={{ __html: safeInline(check.explanation) }} />
          {awaiting && (
            <button onClick={onContinue} className="btn-primary mt-3 !px-4 !py-2 text-xs">
              Continue lesson <ArrowRight size={14} className="inline" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function safeInline(text: string): string {
  // Minimal sanitisation: escape everything, then re-render $...$ via KaTeX
  const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return escaped.replace(/\$([^$]+)\$/g, (_m, tex) => {
    try {
      return katex.renderToString(tex, { throwOnError: false, output: "html" });
    } catch {
      return tex;
    }
  });
}
