import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getSettings } from "@/lib/settings";
import { getSession } from "@/lib/auth";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [settings, session] = await Promise.all([getSettings(), getSession()]);
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        phone1={settings.contact_phone_1}
        user={session ? { firstName: session.firstName, role: session.role } : null}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter
        contact={{
          phone1: settings.contact_phone_1,
          phone2: settings.contact_phone_2,
          email: settings.contact_email,
          whatsapp: settings.contact_whatsapp,
        }}
      />
    </div>
  );
}
