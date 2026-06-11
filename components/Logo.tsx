interface LogoProps {
  /** "dark" = pe fundal închis (text deschis), "light" = pe fundal deschis */
  variant?: "dark" | "light";
  className?: string;
}

/** Marca VITCAROIL: picătură de lubrifiant într-un hexagon tehnic, verde petrol + auriu mat. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 2.5 42.5 13v22L24 45.5 5.5 35V13L24 2.5Z"
        stroke="url(#vg-gold)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 12c4.6 6 8.2 10.4 8.2 15.4 0 4.9-3.7 8.6-8.2 8.6s-8.2-3.7-8.2-8.6c0-5 3.6-9.4 8.2-15.4Z"
        fill="url(#vg-petrol)"
      />
      <path
        d="M20.4 27.2c0 2.1 1.1 3.9 2.8 4.8"
        stroke="#ddc076"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="vg-gold" x1="6" y1="4" x2="42" y2="44">
          <stop stopColor="#ddc076" />
          <stop offset="1" stopColor="#a8842f" />
        </linearGradient>
        <linearGradient id="vg-petrol" x1="16" y1="12" x2="32" y2="36">
          <stop stopColor="#2e7a6a" />
          <stop offset="1" stopColor="#0d3a32" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          variant === "dark" ? "text-white" : "text-petrol-900"
        }`}
      >
        VITCAR<span className="text-gold-500">OIL</span>
      </span>
    </span>
  );
}
