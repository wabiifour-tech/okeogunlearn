"use client";

import { LogOut } from "lucide-react";
import { useFormStatus } from "react-dom";
import { logoutAction } from "@/app/actions/auth";

export function LogoutButton({ className = "", label = "Log out" }: { className?: string; label?: string }) {
  const { pending } = useFormStatus();
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        disabled={pending}
        className={`${className} disabled:cursor-wait disabled:opacity-60`}
        aria-label={label}
      >
        {pending ? (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
        ) : (
          <LogOut size={15} />
        )}
        {pending ? "Signing out…" : label}
      </button>
    </form>
  );
}
