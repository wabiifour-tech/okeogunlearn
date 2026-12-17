"use client";

import katex from "katex";
import { useEffect, useMemo, useState } from "react";
import type { BoardStep, Scene } from "@/lib/ai/types";
import { Diagram } from "./Diagram";

/**
 * The animated whiteboard.
 * - Plain text steps are written character-by-character (handwriting feel).
 * - Math steps render as KaTeX and are revealed with a left-to-right "writing"
 *   wipe, so equations appear progressively like a teacher writing them.
 * - Example scenes number their steps; tip scenes render as callout cards.
 */

function hasMath(text: string): boolean {
  return (text.match(/\$/g) ?? []).length >= 2;
}

function renderKatex(src: string): string {
  // Render a step that mixes prose and $...$ fragments
  const parts = src.split(/(\$[^$]+\$)/g);
  return parts
    .map((seg) => {
      if (seg.startsWith("$") && seg.endsWith("$") && seg.length > 2) {
        try {
          return katex.renderToString(seg.slice(1, -1), { throwOnError: false, output: "html", displayMode: false });
        } catch {
          return seg.replace(/\$/g, "");
        }
      }
      return seg.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    })
    .join("");
}

function MathStep({ display, revealed }: { display: string; revealed: boolean }) {
  const html = useMemo(() => renderKatex(display), [display]);
  return (
    <span
      className={`relative inline-block transition-[clip-path] duration-[1100ms] ease-out ${revealed ? "" : "katex-hidden"}`}
      style={revealed ? undefined : { clipPath: "inset(0 100% 0 0)" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function TextStep({ text, typing, speedFactor }: { text: string; typing: boolean; speedFactor: number }) {
  const [count, setCount] = useState(typing ? 0 : text.length);
  useEffect(() => {
    if (!typing) {
      setCount(text.length);
      return;
    }
    setCount(0);
    const interval = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(interval);
          return c;
        }
        return c + 1;
      });
    }, Math.max(12, 34 / speedFactor));
    return () => clearInterval(interval);
  }, [text, typing, speedFactor]);
  return (
    <span className="inline-block whitespace-pre-wrap">
      {text.slice(0, count)}
      {count < text.length && <span className="inline-block w-[2px] animate-pulse bg-teal-brand align-middle" style={{ height: "1em" }} />}
    </span>
  );
}

export function Whiteboard({
  scene,
  revealedSteps,
  typingActive,
  speedFactor,
}: {
  scene: Scene;
  /** How many steps of this scene are already revealed */
  revealedSteps: number;
  /** Whether the current step should typewrite (true) or appear at once (replay/skip) */
  typingActive: boolean;
  speedFactor: number;
}) {
  const steps: BoardStep[] = scene.steps ?? [{ display: scene.narration, speak: scene.narration }];

  return (
    <div className="relative flex h-full min-h-[280px] flex-col gap-4 overflow-y-auto rounded-2xl bg-[#f8fafc] p-5 sm:p-7">
      {scene.kind === "tip" && (
        <div className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-navy">
          {scene.caption}
        </div>
      )}

      {scene.kind === "example" && (
        <p className="text-sm font-extrabold uppercase tracking-wider text-blue-brand">{scene.caption}</p>
      )}

      {scene.diagram && (
        <div className="mx-auto h-40 w-full max-w-md sm:h-52">
          <Diagram spec={scene.diagram} stepKey={revealedSteps} />
        </div>
      )}

      <ol className="space-y-4">
        {steps.map((step, i) => {
          const revealed = i < revealedSteps;
          const isCurrent = i === revealedSteps - 1;
          const highlight = isCurrent && scene.kind !== "tip";
          return (
            <li
              key={i}
              className={`flex items-start gap-3 text-[15px] leading-relaxed transition-all duration-500 sm:text-base ${
                revealed ? "translate-y-0 opacity-100" : "hidden"
              } ${highlight ? "text-navy" : "text-slate-700"}`}
            >
              {steps.length > 1 && scene.kind !== "tip" && (
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${isCurrent ? "bg-teal-brand text-white" : "bg-navy/10 text-navy"}`}>
                  {i + 1}
                </span>
              )}
              <span className="min-w-0">
                {hasMath(step.display) ? (
                  <MathStep display={step.display} revealed={revealed} />
                ) : (
                  <TextStep text={step.display} typing={typingActive && isCurrent} speedFactor={speedFactor} />
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
