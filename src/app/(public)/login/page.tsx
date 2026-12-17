import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { LoginForm } from "@/components/auth-forms";

export const dynamic = "force-dynamic";
export const metadata = { title: "Student Login" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const settings = await getSettings();

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-md px-4 sm:px-6">
        <div className="card">
          <h1 className="font-display text-2xl font-extrabold text-navy">Welcome back</h1>
          <p className="mt-1.5 text-sm text-slate-600">Log in to your OKE OGUN LEARN account.</p>
          <div className="mt-6">
            <Suspense>
              <LoginForm next={next} />
            </Suspense>
          </div>
          <p className="mt-5 text-center text-xs text-slate-500">
            Trouble logging in? WhatsApp {settings.contact_whatsapp} with your registration ID.
          </p>
        </div>
      </div>
    </section>
  );
}
