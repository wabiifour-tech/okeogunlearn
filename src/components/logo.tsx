import Link from "next/link";

/**
 * Oke Ogun Learn brand assets.
 * The mark is the official stacked-books tile extracted from the brand
 * artwork (public/logo-mark-96.png, with the 512px original at
 * public/logo-mark.png). Wordmark: navy/white text with the signature
 * brand-green full stop.
 */

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-mark-96.png"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className="shrink-0"
      style={{ width: size, height: size }}
    />
  );
}

export function Logo({ size = 36, compact = false }: { size?: number; compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Oke Ogun Learn home">
      <LogoMark size={size} />
      <span className="leading-tight">
        <span className="block font-display font-extrabold text-navy tracking-tight" style={{ fontSize: size * 0.47 }}>
          OKE OGUN LEARN<span className="text-brand-green">.</span>
        </span>
        {!compact && (
          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            WAEC &bull; NECO &bull; JAMB Preparation
          </span>
        )}
      </span>
    </Link>
  );
}
