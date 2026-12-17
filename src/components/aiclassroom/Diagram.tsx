"use client";

import { useEffect, useState } from "react";
import type { DiagramSpec } from "@/lib/ai/types";

/**
 * Animated educational diagrams — pure SVG with draw-on animation.
 * Supports function graphs (linear/quadratic), number lines, right triangles
 * and circle sectors. Subject-agnostic and reusable for future subjects.
 */

function buildPath(spec: Extract<DiagramSpec, { type: "graph" }>): { d: string; viewBox: string } {
  const W = 320, H = 240, pad = 24;
  const xMin = -8, xMax = 8;
  const toPx = (x: number, y: number) => {
    const px = pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
    const ySpan = 60;
    const py = H / 2 - (y / ySpan) * (H / 2 - pad);
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  };
  const pts: string[] = [];
  const f = (x: number) =>
    spec.fn === "quadratic"
      ? spec.a * x * x + spec.b * x + (spec.c ?? 0)
      : spec.a * x + spec.b;
  for (let x = xMin; x <= xMax; x += 0.25) {
    pts.push(toPx(x, f(x)));
  }
  return {
    d: `M${pts.join(" L")}`,
    viewBox: `0 0 ${W} ${H}`,
  };
}

export function Diagram({ spec, stepKey }: { spec: DiagramSpec; stepKey: number }) {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    setDrawn(false);
    const t = setTimeout(() => setDrawn(true), 60);
    return () => clearTimeout(t);
  }, [stepKey, spec]);

  const common = `transition-all duration-[1400ms] ease-out ${drawn ? "opacity-100" : "opacity-0"}`;

  if (spec.type === "graph") {
    const { d, viewBox } = buildPath(spec);
    return (
      <svg viewBox={viewBox} className="h-full w-full" role="img" aria-label={spec.label ?? "graph"}>
        <defs>
          <pattern id={`grid-${stepKey}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="#e2e8f0" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="320" height="240" fill={`url(#grid-${stepKey})`} rx="12" />
        <line x1="16" y1="120" x2="304" y2="120" stroke="#94a3b8" strokeWidth="1.5" className={common} />
        <line x1="160" y1="16" x2="160" y2="224" stroke="#94a3b8" strokeWidth="1.5" className={common} />
        <path
          d={d}
          fill="none"
          stroke="#08A6A6"
          strokeWidth="3"
          strokeLinecap="round"
          className={common}
          style={drawn ? undefined : { strokeDasharray: "700", strokeDashoffset: "700" }}
        />
        {drawn && <text x="196" y="34" fontSize="14" fontWeight="700" fill="#1769AA">{spec.label}</text>}
        <text x="290" y="134" fontSize="11" fill="#64748b">x</text>
        <text x="166" y="26" fontSize="11" fill="#64748b">y</text>
      </svg>
    );
  }

  if (spec.type === "numberline") {
    const span = spec.to - spec.from || 10;
    const x = (n: number) => 24 + ((n - spec.from) / span) * 272;
    return (
      <svg viewBox="0 0 320 120" className="h-full w-full" role="img" aria-label={spec.label ?? "number line"}>
        <line x1="20" y1="60" x2="300" y2="60" stroke="#0B1F4D" strokeWidth="2.5" className={common} />
        {Array.from({ length: span + 1 }, (_, i) => spec.from + i).map((n) => (
          <g key={n} className={common}>
            <line x1={x(n)} y1="52" x2={x(n)} y2="68" stroke="#0B1F4D" strokeWidth="2" />
            <text x={x(n)} y="86" textAnchor="middle" fontSize="11" fill="#475569">{n}</text>
          </g>
        ))}
        {spec.marks.map((m) => (
          <circle key={m} cx={x(m)} cy="60" r="6" fill="#F59E0B" stroke="#0B1F4D" strokeWidth="1.5" className={common} />
        ))}
      </svg>
    );
  }

  if (spec.type === "triangle") {
    const [b, h, hyp] = spec.sides ?? [3, 4, 5];
    return (
      <svg viewBox="0 0 320 220" className="h-full w-full" role="img" aria-label={spec.label ?? "triangle"}>
        <path d="M70,180 L250,180 L250,40 Z" fill="none" stroke="#0B1F4D" strokeWidth="3" className={common} />
        <path d="M70,180 L90,180 L90,160 L70,160 Z" fill="none" stroke="#64748b" strokeWidth="1.5" className={common} />
        <text x="150" y="198" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1769AA">adjacent = {b}</text>
        <text x="262" y="115" fontSize="13" fontWeight="700" fill="#1769AA">opposite = {h}</text>
        <text x="140" y="98" fontSize="13" fontWeight="700" fill="#F59E0B" transform="rotate(-36 140 98)">hypotenuse = {hyp}</text>
        <text x="80" y="172" fontSize="14" fontWeight="700" fill="#08A6A6">{spec.angleLabel ?? "θ"}</text>
      </svg>
    );
  }

  // circle / sector
  const deg = spec.angleDegrees ?? 90;
  const r = 70, cx = 130, cy = 110;
  const rad = ((360 - deg) * Math.PI) / 180;
  const ex = cx + r * Math.cos(rad);
  const ey = cy + r * Math.sin(rad);
  const large = deg > 180 ? 1 : 0;
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" role="img" aria-label={spec.label ?? "circle"}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#0B1F4D" strokeWidth="2.5" className={common} />
      <path d={`M${cx},${cy} L${cx + r},${cy} A${r},${r} 0 ${large} 1 ${ex.toFixed(1)},${ey.toFixed(1)} Z`} fill="#F59E0B" opacity="0.45" className={common} />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="#08A6A6" strokeWidth="2" className={common} />
      <line x1={cx} y1={cy} x2={ex.toFixed(1)} y2={ey.toFixed(1)} stroke="#08A6A6" strokeWidth="2" className={common} />
      <text x={cx + 18} y={cy - 16} fontSize="13" fontWeight="700" fill="#1769AA">{deg}°</text>
      <text x={cx - 10} y={cy + r + 24} textAnchor="middle" fontSize="12" fill="#475569">radius r = {spec.radius ?? "r"}</text>
    </svg>
  );
}
