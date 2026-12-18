import Link from "next/link";

export const metadata = { title: "Offline" };

export default function OfflinePage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-6xl font-extrabold text-navy">Offline</p>
      <h1 className="mt-4 font-display text-xl font-bold text-navy">You are not connected</h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
        Oke Ogun Learn is installed as an app on your device, but this page needs an internet
        connection. Reconnect and try again — your practice results are saved automatically once
        you are back online.
      </p>
      <Link href="/" className="btn-primary mt-6">Back to Home</Link>
    </div>
  );
}
