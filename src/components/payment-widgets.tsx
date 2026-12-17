"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";

export function WhatsAppSendButton({ link }: { link: string }) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="btn-teal !px-4 !py-2.5 text-sm">
      <MessageCircle size={16} /> Send Receipt on WhatsApp
    </a>
  );
}

export function CopyButton({ value, label }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {}
      }}
      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200"
      aria-label={label ?? "Copy"}
    >
      {copied ? <Check size={13} className="text-teal-brand" /> : <Copy size={13} />}
      {copied ? "Copied" : label ?? "Copy"}
    </button>
  );
}

export function PaymentBankCard({
  bankName,
  bankNameAlt,
  accountName,
  accountNumber,
  amount,
  reference,
  courseName,
  waLink,
}: {
  bankName: string;
  bankNameAlt: string;
  accountName: string;
  accountNumber: string;
  amount: string;
  reference: string;
  courseName: string;
  waLink: string;
}) {
  return (
    <div className="rounded-2xl border border-gold/50 bg-gold/5 p-5">
      <p className="text-sm font-bold uppercase tracking-wider text-yellow-700">Action required — pay by bank transfer</p>
      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-slate-500">Course</dt><dd className="font-semibold text-navy">{courseName}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-slate-500">Amount</dt>
          <dd className="flex items-center gap-2"><span className="font-display text-lg font-extrabold text-teal-brand">{amount}</span><CopyButton value={amount.replace("₦", "").replace(/,/g, "")} /></dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-slate-500">Bank</dt><dd className="font-semibold text-navy">{bankName} / {bankNameAlt}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-slate-500">Account name</dt><dd className="font-semibold text-navy">{accountName}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-slate-500">Account number</dt>
          <dd className="flex items-center gap-2"><span className="font-display text-lg font-extrabold tracking-wider text-navy">{accountNumber}</span><CopyButton value={accountNumber} /></dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-slate-500">Reference</dt>
          <dd className="flex items-center gap-2"><span className="font-mono text-sm font-bold text-navy">{reference}</span><CopyButton value={reference} /></dd>
        </div>
      </dl>
      <div className="mt-4">
        <WhatsAppSendButton link={waLink} />
      </div>
    </div>
  );
}
