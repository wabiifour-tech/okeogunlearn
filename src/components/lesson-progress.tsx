"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, CircleDashed } from "lucide-react";
import { toggleLessonCompleteAction } from "@/app/actions/student";
import { useRouter } from "next/navigation";

export function LessonCompleteButton({ lessonId, initialCompleted }: { lessonId: string; initialCompleted: boolean }) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const toggle = () => {
    startTransition(async () => {
      const res = await toggleLessonCompleteAction(lessonId);
      if (res.ok) {
        setCompleted(res.completed);
        router.refresh();
      }
    });
  };

  return (
    <button
      onClick={toggle}
      disabled={pending}
      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
        completed
          ? "bg-teal-brand text-white hover:bg-teal-700"
          : "border border-slate-300 bg-white text-navy hover:border-teal-brand"
      } ${pending ? "opacity-60" : ""}`}
    >
      {completed ? <CheckCircle2 size={17} /> : <CircleDashed size={17} />}
      {completed ? "Completed — click to undo" : "Mark as completed"}
    </button>
  );
}
