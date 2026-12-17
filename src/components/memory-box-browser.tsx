"use client";

import { useMemo, useState } from "react";
import { Bookmark, BookOpen, Eye, EyeOff, Lightbulb, Search, Target } from "lucide-react";
import { MathText } from "@/components/math";

type Item = {
  id: string;
  subject: string;
  category: string;
  title: string;
  content: string;
  example: string | null;
  examApplication: string | null;
  recallQuestion: string | null;
  recallAnswer: string | null;
  tags?: string | null;
};

const CATEGORY_STYLES: Record<string, string> = {
  CONCEPT: "bg-blue-brand/10 text-blue-brand",
  DEFINITION: "bg-teal-brand/10 text-teal-brand",
  FORMULA: "bg-navy/10 text-navy",
  EXAMPLE: "bg-gold/15 text-yellow-700",
  APPLICATION: "bg-teal-brand/10 text-teal-brand",
  RECALL: "bg-gold/15 text-yellow-700",
};
const CATEGORY_LABELS: Record<string, string> = {
  CONCEPT: "Important concept",
  DEFINITION: "Definition",
  FORMULA: "Formula",
  EXAMPLE: "Worked example",
  APPLICATION: "Exam application",
  RECALL: "Quick recall",
};

export function MemoryBoxBrowser({
  subjects,
  items,
}: {
  subjects: Array<{ slug: string; name: string }>;
  items: Item[];
}) {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("ALL");
  const [category, setCategory] = useState("ALL");
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      if (subject !== "ALL" && i.subject !== subject) return false;
      if (category !== "ALL" && i.category !== category) return false;
      if (!q) return true;
      return [i.title, i.content, i.example ?? "", i.tags ?? ""].join(" ").toLowerCase().includes(q);
    });
  }, [items, query, subject, category]);

  const toggleReveal = (id: string) =>
    setRevealed((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleBookmark = (id: string) =>
    setBookmarks((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="input !pl-10"
            placeholder="Search concepts, formulas, definitions…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search Memory Box"
          />
        </div>
        <select className="input md:w-52" value={subject} onChange={(e) => setSubject(e.target.value)} aria-label="Filter by subject">
          <option value="ALL">All subjects</option>
          {subjects.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
        </select>
        <select className="input md:w-48" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by type">
          <option value="ALL">All types</option>
          {Object.keys(CATEGORY_LABELS).map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
        </select>
      </div>

      <p className="mt-4 text-sm text-slate-500">
        {filtered.length} card{filtered.length === 1 ? "" : "s"} · {bookmarks.size} bookmarked
      </p>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.id} className="card">
            <div className="flex items-start justify-between gap-3">
              <span className={`badge ${CATEGORY_STYLES[item.category] ?? "bg-slate-100 text-slate-600"}`}>
                {item.category === "FORMULA" ? <BookOpen size={13} /> : item.category === "RECALL" ? <Target size={13} /> : <Lightbulb size={13} />}
                {CATEGORY_LABELS[item.category] ?? item.category}
              </span>
              <button
                onClick={() => toggleBookmark(item.id)}
                className={`rounded-lg p-1.5 transition ${bookmarks.has(item.id) ? "text-gold" : "text-slate-300 hover:text-slate-500"}`}
                aria-label="Bookmark card"
              >
                <Bookmark size={17} fill={bookmarks.has(item.id) ? "currentColor" : "none"} />
              </button>
            </div>
            <h2 className="mt-3 font-display text-lg font-bold text-navy">{item.title}</h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">{item.subject}</p>
            <div className="mt-3 text-sm leading-relaxed text-slate-700">
              <MathText text={item.content} />
            </div>
            {item.example && (
              <p className="mt-3 rounded-xl bg-cream p-3 text-sm leading-relaxed text-slate-700">
                <strong className="text-navy">Example:</strong> <MathText text={item.example} />
              </p>
            )}
            {item.examApplication && (
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                <strong className="text-navy">Exam application:</strong> <MathText text={item.examApplication} />
              </p>
            )}
            {item.recallQuestion && (
              <div className="mt-4 rounded-xl border border-dashed border-teal-brand/40 bg-teal-brand/5 p-4">
                <p className="text-sm font-semibold text-navy">
                  <Target size={14} className="mr-1.5 inline text-teal-brand" /> {item.recallQuestion}
                </p>
                {revealed.has(item.id) ? (
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.recallAnswer}</p>
                ) : (
                  <button onClick={() => toggleReveal(item.id)} className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-teal-brand hover:underline">
                    <Eye size={15} /> Reveal answer
                  </button>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card mt-5 text-center text-slate-500">
          No cards match your filters yet. Try a different search or subject — new cards are added regularly.
        </div>
      )}
    </div>
  );
}
