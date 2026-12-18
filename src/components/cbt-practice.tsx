"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle, ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, CheckCircle2,
  ChevronLeft, ChevronRight, Flag, Flame, Medal, Timer, Trophy, XCircle,
} from "lucide-react";
import { MathText } from "@/components/math";

type QuestionDTO = {
  index: number;
  id: string;
  topic: string;
  text: string;
  options: string[];
  isVerifiedPast: boolean;
  sourceLabel: string;
  difficulty: string;
  examType?: string;
};

type ResultDTO = {
  id: string;
  topic: string;
  text: string;
  options: string[];
  chosen: number | null;
  correctIndex: number;
  correct: boolean;
  explanation: string;
  isVerifiedPast: boolean;
  sourceLabel: string;
};

type Phase = "idle" | "active" | "results";

type ModeDef = {
  key: string;
  label: string;
  desc: string;
  count: number;
  minutes: number;
  needsTopic?: boolean;
  needsLevel?: boolean;
  authOnly?: boolean;
};

const MODES: ModeDef[] = [
  { key: "QUICK", label: "Quick Practice", desc: "10 random questions, untimed", count: 10, minutes: 0 },
  { key: "TOPIC", label: "Topic Practice", desc: "15 questions from one topic of your choice", count: 15, minutes: 0, needsTopic: true },
  { key: "YEAR", label: "Class Practice (SS1–SS3)", desc: "15 questions drawn from your class syllabus", count: 15, minutes: 20, needsLevel: true },
  { key: "WAEC", label: "WAEC-Style Practice", desc: "20 questions in WAEC objective style · 25 min", count: 20, minutes: 25 },
  { key: "NECO", label: "NECO-Style Practice", desc: "20 questions in NECO objective style · 25 min", count: 20, minutes: 25 },
  { key: "TIMED", label: "Timed Test", desc: "15 questions in 20 minutes — exam conditions", count: 15, minutes: 20 },
  { key: "MOCK", label: "Mixed Mock Exam", desc: "40 questions across all topics · 60 min — full simulation", count: 40, minutes: 60 },
  { key: "DAILY", label: "Daily Challenge", desc: "10 set questions today — everyone gets the same set", count: 10, minutes: 15 },
  { key: "MISTAKES", label: "Mistake Bank", desc: "Retry the questions you got wrong (account needed)", count: 10, minutes: 0, authOnly: true },
  { key: "BOOKMARKS", label: "Bookmarked", desc: "Practice your saved questions (account needed)", count: 10, minutes: 0, authOnly: true },
];

const GRADE_COLOR: Record<string, string> = {
  A1: "text-teal-brand", B2: "text-teal-brand", B3: "text-teal-brand",
  C4: "text-gold", C5: "text-gold", C6: "text-gold",
  D7: "text-orange-500", E8: "text-red-500", F9: "text-red-600",
};

export function CBTPractice({
  subjectSlug,
  subjectName,
  topics,
  canBookmark,
}: {
  subjectSlug: string;
  subjectName: string;
  topics: string[];
  canBookmark: boolean;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [modeKey, setModeKey] = useState("QUICK");
  const [topic, setTopic] = useState<string>("ALL");
  const [level, setLevel] = useState<string>("SS1");
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuestionDTO[]>([]);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [flags, setFlags] = useState<Set<string>>(new Set());
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [current, setCurrent] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [dailyRemaining, setDailyRemaining] = useState<number | null>(null);
  const [results, setResults] = useState<ResultDTO[] | null>(null);
  const [wrongOnly, setWrongOnly] = useState(false);
  const [score, setScore] = useState<{ correct: number; total: number; percent: number; grade?: string } | null>(null);
  const [streakInfo, setStreakInfo] = useState<{ currentStreak: number; longestStreak: number; incremented: boolean } | null>(null);
  const [newBadges, setNewBadges] = useState<Array<{ code: string; name: string; description: string }>>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submittedRef = useRef(false);

  const mode = MODES.find((m) => m.key === modeKey)!;
  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id] !== undefined && answers[q.id] !== null).length,
    [questions, answers],
  );

  const start = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        subject: subjectSlug,
        mode: modeKey,
        count: String(mode.count),
      });
      if (mode.needsTopic && topic !== "ALL") params.set("topic", topic);
      if (mode.key === "YEAR") params.set("level", level);
      const res = await fetch(`/api/cbt/questions?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not load questions.");
        return;
      }
      setAttemptId(data.attemptId);
      setQuestions(data.questions);
      setAnswers({});
      setFlags(new Set());
      setCurrent(0);
      setSecondsLeft(mode.minutes * 60);
      setElapsed(0);
      setResults(null);
      setScore(null);
      setStreakInfo(null);
      setNewBadges([]);
      setDailyRemaining(data.dailyRemaining);
      submittedRef.current = false;
      setPhase("active");
    } finally {
      setBusy(false);
    }
  }, [subjectSlug, modeKey, mode, topic, level]);

  const submit = useCallback(async () => {
    if (!attemptId || submittedRef.current) return;
    submittedRef.current = true;
    setBusy(true);
    try {
      const res = await fetch("/api/cbt/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attemptId,
          timeSpentSec: elapsed,
          answers: questions.map((q) => ({ id: q.id, choice: answers[q.id] ?? null })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not submit.");
        submittedRef.current = false;
        return;
      }
      setResults(data.results);
      setScore({ correct: data.correctCount, total: data.total, percent: data.scorePercent, grade: data.grade });
      setStreakInfo(data.streak ?? null);
      setNewBadges(data.newBadges ?? []);
      setPhase("results");
    } finally {
      setBusy(false);
    }
  }, [attemptId, elapsed, questions, answers]);

  const toggleBookmark = useCallback(async (questionId: string) => {
    if (!canBookmark) return;
    const optimistic = !bookmarks.has(questionId);
    setBookmarks((b) => {
      const n = new Set(b);
      if (optimistic) n.add(questionId);
      else n.delete(questionId);
      return n;
    });
    try {
      const res = await fetch("/api/cbt/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setBookmarks((b) => {
        const n = new Set(b);
        if (data.bookmarked) n.add(questionId);
        else n.delete(questionId);
        return n;
      });
    } catch {
      setBookmarks((b) => {
        const n = new Set(b);
        if (optimistic) n.delete(questionId);
        else n.add(questionId);
        return n;
      });
    }
  }, [canBookmark, bookmarks]);

  // countdown timer with auto-submit
  useEffect(() => {
    if (phase !== "active") return;
    const t = setInterval(() => {
      setElapsed((e) => e + 1);
      if (mode.minutes > 0) {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(t);
            void submit();
            return 0;
          }
          return s - 1;
        });
      }
    }, 1000);
    return () => clearInterval(t);
  }, [phase, mode.minutes, submit]);

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const q = questions[current];

  // ───────── Results view ─────────
  if (phase === "results" && results && score) {
    const gradeColor = score.grade ? GRADE_COLOR[score.grade] ?? "text-navy" : "text-navy";
    return (
      <div className="space-y-6">
        <div className="card text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">{subjectName} — {mode.label}</p>
          <p className={`mt-3 font-display text-6xl font-extrabold ${score.percent >= 70 ? "text-teal-brand" : score.percent >= 50 ? "text-gold" : "text-red-500"}`}>
            {score.percent}%
          </p>
          {score.grade && (
            <p className={`mt-1 inline-flex items-center gap-2 rounded-full bg-navy/5 px-4 py-1.5 text-sm font-bold ${gradeColor}`}>
              WAEC Grade: <span className="font-display text-lg">{score.grade}</span>
            </p>
          )}
          <p className="mt-2 text-slate-600">
            You scored <strong>{score.correct}</strong> out of <strong>{score.total}</strong> in {fmt(elapsed)}
          </p>

          {/* Phase 5: streak + badges earned in this session (students only) */}
          {(streakInfo || newBadges.length > 0) && (
            <div className="mx-auto mt-5 flex max-w-lg flex-col items-center gap-2 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm">
              {streakInfo && (
                <p className="flex items-center gap-1.5 font-semibold text-navy">
                  <Flame size={16} className="text-gold" />
                  {streakInfo.incremented
                    ? `${streakInfo.currentStreak}-day streak — come back tomorrow to keep it burning!`
                    : `Streak safe: ${streakInfo.currentStreak} day${streakInfo.currentStreak === 1 ? "" : "s"} and counting`}
                </p>
              )}
              {newBadges.map((b) => (
                <p key={b.code} className="flex items-center gap-1.5 font-semibold text-teal-brand">
                  <Medal size={16} /> New badge unlocked: {b.name}!
                </p>
              ))}
              <Link href="/dashboard/achievements" className="text-xs font-semibold text-blue-brand hover:underline">
                View all achievements →
              </Link>
            </div>
          )}

          {/* guests: growth nudge */}
          {!canBookmark && (
            <div className="mx-auto mt-5 flex max-w-lg items-center justify-center gap-2 rounded-2xl bg-navy/5 px-4 py-3 text-sm">
              <Trophy size={16} className="text-navy" />
              <span className="text-slate-600">
                <Link href="/register" className="font-semibold text-navy underline-offset-2 hover:underline">Create a free account</Link>
                 to earn badges, build a streak and appear on the leaderboard.
              </span>
            </div>
          )}

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button onClick={start} disabled={busy} className="btn-primary">Try Again</button>
            <button onClick={() => setPhase("idle")} className="btn-outline">Change Settings</button>
          </div>
        </div>

        <div className="space-y-4">
          {results.some((r) => !r.correct) && (
            <div className="flex justify-end">
              <button
                onClick={() => setWrongOnly((v) => !v)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  wrongOnly ? "bg-red-500 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-red-300"
                }`}
              >
                <XCircle size={14} className="mr-1.5 inline" />
                {wrongOnly ? "Showing wrong only — show all" : "Show wrong only"}
              </button>
            </div>
          )}
          {results
            .filter((r) => !wrongOnly || !r.correct)
            .map((r, i) => (
            <div key={r.id} className="card">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-navy">
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">{i + 1}</span>
                  <MathText text={r.text} />
                </p>
                {r.correct
                  ? <span className="badge shrink-0 bg-teal-brand/10 text-teal-brand"><CheckCircle2 size={14} /> Correct</span>
                  : <span className="badge shrink-0 bg-red-100 text-red-600"><XCircle size={14} /> {r.chosen === null ? "Unanswered" : "Wrong"}</span>}
              </div>
              <div className="mt-3 space-y-1.5 text-sm">
                {r.options.map((opt, oi) => (
                  <p
                    key={oi}
                    className={`rounded-lg px-3 py-2 ${
                      oi === r.correctIndex ? "bg-teal-brand/10 font-semibold text-teal-brand"
                      : oi === r.chosen ? "bg-red-50 text-red-600"
                      : "text-slate-600"
                    }`}
                  >
                    {String.fromCharCode(65 + oi)}. <MathText text={opt} />
                  </p>
                ))}
              </div>
              {r.explanation && (
                <p className="mt-3 rounded-xl bg-cream p-3 text-sm leading-relaxed text-slate-700">
                  <strong className="text-navy">Explanation:</strong> <MathText text={r.explanation} />
                </p>
              )}
              <p className="mt-2 text-xs text-slate-400">Source: {r.sourceLabel}{r.topic ? ` · Topic: ${r.topic}` : ""}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ───────── Active practice view ─────────
  if (phase === "active" && q) {
    const timerCritical = mode.minutes > 0 && secondsLeft < 120;
    return (
      <div className="space-y-5">
        {/* status bar */}
        <div className="card flex flex-wrap items-center justify-between gap-3 !p-4">
          <div className="flex items-center gap-4 text-sm">
            <span className="font-semibold text-navy">{subjectName}</span>
            <span className="text-slate-500">{answeredCount}/{questions.length} answered</span>
            <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{mode.label}</span>
          </div>
          <div className="flex items-center gap-3">
            {mode.minutes > 0 && (
              <span className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-sm font-bold ${timerCritical ? "bg-red-50 text-red-600" : "bg-navy/5 text-navy"}`}>
                <Timer size={15} /> {fmt(secondsLeft)}
              </span>
            )}
            <button onClick={() => void submit()} disabled={busy} className="btn-teal !px-4 !py-2 text-sm">
              Submit Test
            </button>
          </div>
        </div>

        {/* progress bar */}
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-teal-brand transition-all" style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
        </div>

        {/* question card */}
        <div className="card">
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Question {current + 1} of {questions.length} · {q.topic} · {q.difficulty}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              {canBookmark && (
                <button
                  onClick={() => void toggleBookmark(q.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    bookmarks.has(q.id) ? "bg-teal-brand/10 text-teal-brand" : "bg-slate-100 text-slate-500 hover:text-navy"
                  }`}
                  aria-label="Bookmark question"
                >
                  {bookmarks.has(q.id) ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                  {bookmarks.has(q.id) ? "Saved" : "Save"}
                </button>
              )}
              <button
                onClick={() => setFlags((f) => { const n = new Set(f); n.has(q.id) ? n.delete(q.id) : n.add(q.id); return n; })}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  flags.has(q.id) ? "bg-gold/15 text-yellow-700" : "bg-slate-100 text-slate-500 hover:text-navy"
                }`}
              >
                <Flag size={13} /> {flags.has(q.id) ? "Flagged" : "Flag for review"}
              </button>
            </div>
          </div>
          <p className="mt-4 text-lg leading-relaxed text-ink"><MathText text={q.text} /></p>
          <div className="mt-5 space-y-2.5">
            {q.options.map((opt, oi) => {
              const chosen = answers[q.id] === oi;
              return (
                <button
                  key={oi}
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                    chosen ? "border-teal-brand bg-teal-brand/5 font-semibold text-navy" : "border-slate-200 bg-white text-slate-700 hover:border-teal-brand/40"
                  }`}
                >
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${chosen ? "bg-teal-brand text-white" : "bg-slate-100 text-slate-600"}`}>
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span className="pt-0.5"><MathText text={opt} /></span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <button onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0} className="btn-outline !px-4 !py-2 text-sm">
              <ArrowLeft size={15} /> Previous
            </button>
            <button
              onClick={() => setAnswers((a) => ({ ...a, [q.id]: null }))}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600"
            >
              Clear answer
            </button>
            {current < questions.length - 1 ? (
              <button onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))} className="btn-primary !px-4 !py-2 text-sm">
                Next <ArrowRight size={15} />
              </button>
            ) : (
              <button onClick={() => void submit()} disabled={busy} className="btn-gold !px-4 !py-2 text-sm">Submit</button>
            )}
          </div>
        </div>

        {/* navigator */}
        <div className="card">
          <p className="text-sm font-semibold text-navy">Question navigator</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {questions.map((qq, i) => {
              const answered = answers[qq.id] !== undefined && answers[qq.id] !== null;
              return (
                <button
                  key={qq.id}
                  onClick={() => setCurrent(i)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold transition ${
                    i === current ? "ring-2 ring-navy ring-offset-1"
                    : flags.has(qq.id) ? "bg-gold/15 text-yellow-700"
                    : answered ? "bg-teal-brand text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            <span className="mr-3"><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-teal-brand" /> answered</span>
            <span className="mr-3"><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-gold" /> flagged</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-slate-300" /> unanswered</span>
          </p>
        </div>
      </div>
    );
  }

  // ───────── Setup view ─────────
  return (
    <div className="card">
      <h2 className="font-display text-xl font-bold text-navy">{subjectName} — Practice settings</h2>
      <p className="mt-1 text-sm text-slate-500">Every session is freshly shuffled — you will never see the same paper twice.</p>
      {dailyRemaining !== null && (
        <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
          <AlertTriangle size={15} className="text-gold" /> Free daily questions remaining today: <strong>{dailyRemaining}</strong>
          <Link href="/register" className="font-semibold text-blue-brand hover:underline">Register for more</Link>
        </p>
      )}
      {error && <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <p className="label mt-5">Choose a mode</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MODES.map((m) => (
          <button
            key={m.key}
            onClick={() => setModeKey(m.key)}
            className={`rounded-xl border p-4 text-left transition ${
              modeKey === m.key ? "border-teal-brand bg-teal-brand/5 shadow-sm" : "border-slate-200 bg-white hover:border-teal-brand/40"
            }`}
          >
            <p className="font-display font-bold text-navy">{m.label}</p>
            <p className="mt-1 text-xs text-slate-500">{m.desc}</p>
          </button>
        ))}
      </div>

      {mode.needsTopic && topics.length > 0 && (
        <div className="mt-5">
          <label htmlFor="topic" className="label">Topic</label>
          <select id="topic" className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="ALL">All topics</option>
            {topics.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      )}

      {mode.needsLevel && (
        <div className="mt-5">
          <label htmlFor="level" className="label">Class (syllabus year)</label>
          <select id="level" className="input" value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="SS1">SS1</option>
            <option value="SS2">SS2</option>
            <option value="SS3">SS3</option>
          </select>
          <p className="mt-1 text-xs text-slate-400">Questions are drawn from the topics mapped to that class in the WAEC/NECO syllabus.</p>
        </div>
      )}

      {mode.authOnly && !canBookmark && (
        <p className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-slate-700">
          <Link href="/login" className="font-semibold text-navy underline">Sign in</Link> or{" "}
          <Link href="/register" className="font-semibold text-navy underline">register</Link> to use the {mode.label.toLowerCase()}.
        </p>
      )}

      <button onClick={start} disabled={busy} className="btn-primary mt-6 w-full !py-3.5 text-base">
        <ChevronRight size={18} /> {busy ? "Loading questions…" : "Start Practice"}
      </button>
      <p className="mt-3 text-center text-xs text-slate-400">
        Automatic marking · WAEC A1–F9 grade on every result · countdown timer on timed modes · flag and bookmark questions · auto-submit when time ends
      </p>
    </div>
  );
}
