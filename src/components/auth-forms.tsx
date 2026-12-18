"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { AlertCircle, Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { loginAction, type LoginState } from "@/app/actions/auth";

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(loginAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="next" value={next ?? ""} />

      {state?.error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Sign-in failed</p>
            <p className="mt-0.5 text-red-600">{state.error}</p>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="email" className="label">Email address</label>
        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            className="input"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="label">Password</label>
        </div>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            className="input pr-12"
            placeholder="Your password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-navy"
          >
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn-primary w-full !py-3 disabled:opacity-70"
      >
        {pending ? <Loader2 size={17} className="animate-spin" /> : <LogIn size={17} />}
        {pending ? "Signing you in…" : "Sign In"}
      </button>

      <div className="rounded-xl bg-navy/5 px-4 py-3 text-center text-sm text-slate-600">
        New to OKE OGUN LEARN?{" "}
        <Link href="/register" className="font-semibold text-blue-brand hover:underline">
          Create your account
        </Link>
        <span className="mx-1.5 text-slate-300">·</span>
        <span className="text-xs text-slate-500">It takes about 2 minutes</span>
      </div>
    </form>
  );
}
