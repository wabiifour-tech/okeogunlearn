import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { SetupForm } from "@/components/setup-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "First-Time Admin Setup" };

export default async function SetupAdminPage() {
  const existing = await prisma.user.findFirst({ where: { role: "SUPER_ADMIN" } });
  if (existing) {
    // Setup is one-time; once a Super Admin exists, send visitors to login.
    return (
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-md px-4">
          <div className="card text-center">
            <ShieldCheck size={32} className="mx-auto text-teal-brand" />
            <h1 className="mt-3 font-display text-xl font-bold text-navy">Setup already completed</h1>
            <p className="mt-2 text-sm text-slate-600">
              A Super Admin already exists. Additional staff accounts are created by an
              administrator, or with the create-admin script on the server.
            </p>
            <a href="/login" className="btn-primary mt-5 w-full">Go to Login</a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-lg px-4 sm:px-6">
        <div className="card">
          <h1 className="font-display text-2xl font-extrabold text-navy">First-time Super Admin setup</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            This one-time page creates the platform owner account. It requires the{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">SETUP_TOKEN</code> value
            from the server environment — it is never hardcoded. No default admin credentials ship
            with this application.
          </p>
          <div className="mt-6">
            <SetupForm />
          </div>
        </div>
      </div>
    </section>
  );
}
