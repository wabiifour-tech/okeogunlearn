export const metadata = { title: "FAQ" };

const FAQS: Array<{ q: string; a: string }> = [
  { q: "What is OKE OGUN LEARN?", a: "OKE OGUN LEARN is an online learning platform by Oke Ogun Learn for SS1–SS3 students and exam candidates. It offers structured Mathematics and English Language courses, a revision Memory Box, and a free CBT practice centre covering 12 subjects." },
  { q: "Who can register?", a: "SS1, SS2 and SS3 students, secondary school graduates preparing for examinations, and candidates preparing for WAEC or NECO. Students select their class, examination type (WAEC or NECO) and examination year at registration." },
  { q: "How much do courses cost?", a: "Mathematics is ₦5,000, English Language is ₦5,000, and the combined Mathematics + English package is ₦11,000. Each is a one-time payment for 12 months of access from the day your payment is approved." },
  { q: "How do I pay?", a: "By bank transfer only. After registering, your dashboard shows the correct amount, our bank details (account name and number) and your unique transaction reference. Transfer the exact amount, then send the receipt to our official WhatsApp line with your details." },
  { q: "How long does payment verification take?", a: "Typically within 24 hours. An administrator checks the actual bank credit before approving — screenshots or app notifications alone never activate access. Your course remains locked until verification completes." },
  { q: "Can I pay for one course now and add the other later?", a: "Yes. From your dashboard you can add Mathematics, English Language or the combined package at any time. Entitlements are tracked individually, so buying Mathematics never automatically unlocks English lessons." },
  { q: "What happens when my 12 months expire?", a: "Your course access expires and lessons become locked again, but your account, scores and history remain. You can renew or extend access by paying again from your dashboard — administrators can approve an extension that adds to your remaining time." },
  { q: "Is the CBT practice really free?", a: "Yes. Visitors without accounts get 10 free questions per day by default. Registered students get extended daily limits, saved results, a personal mistake bank, bookmarks and performance analytics." },
  { q: "Are the practice questions real past questions?", a: "Only when clearly labelled. Genuine verified past questions carry their source (for example 'WAEC 2023'). Questions written by Oke Ogun are always labelled 'Oke Ogun Practice'. We never present practice questions as authentic past questions." },
  { q: "Does buying a course guarantee a certificate?", a: "No. Payment gives you access; certificates are earned by meeting the course completion requirement (80% by default, as configured by administrators). Payment alone never qualifies a student for a certificate." },
  { q: "When is the JAMB programme starting?", a: "The dedicated JAMB programme is coming soon. Join the waitlist on the JAMB page and you will be contacted the moment registration opens. JAMB payments are not collected until the programme is officially activated." },
  { q: "I need help with my account. Who do I contact?", a: "Call or WhatsApp +234 906 122 4539, call +234 816 588 1562, or email nextgeninitiative@gmail.com. Include your registration ID in every message so we can find your account quickly." },
];

export default function FAQPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-extrabold">Frequently Asked Questions</h1>
          <p className="mt-3 max-w-2xl text-white/75">
            Everything about registration, payments, course access and practice tools.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="space-y-4">
          {FAQS.map((f, i) => (
            <details key={i} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-sm" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                {f.q}
                <span className="text-teal-brand transition group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
