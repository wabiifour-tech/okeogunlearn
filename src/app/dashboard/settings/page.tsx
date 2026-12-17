import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { PasswordForm, ProfileForm } from "@/components/student-settings-forms";

export const dynamic = "force-dynamic";
export const metadata = { title: "Profile Settings" };

export default async function DashboardSettingsPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const [user, settings] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.id } }),
    getSettings(),
  ]);
  if (!user) redirect("/login");

  const examYears = settings.exam_years.split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Profile Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Registration ID <span className="font-mono font-semibold text-navy">{user.regId}</span> · Member since{" "}
          {user.createdAt.toLocaleDateString("en-NG", { month: "long", year: "numeric" })}
        </p>
      </div>

      <div className="card">
        <h2 className="mb-4 font-display text-lg font-bold text-navy">Personal details</h2>
        <ProfileForm
          user={{
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            whatsapp: user.whatsapp,
            state: user.state,
            school: user.school,
            currentClass: user.currentClass,
            examType: user.examType,
            examYear: user.examYear,
          }}
          examYears={examYears}
        />
      </div>

      <div className="card">
        <h2 className="mb-4 font-display text-lg font-bold text-navy">Change password</h2>
        <PasswordForm />
      </div>
    </div>
  );
}
