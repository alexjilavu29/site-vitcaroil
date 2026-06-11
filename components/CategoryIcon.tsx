import type { CategoryId } from "@/lib/products";

/** Iconografie tehnică de linie pentru cele șase categorii de produse. */
export default function CategoryIcon({
  category,
  className = "h-7 w-7",
}: {
  category: CategoryId;
  className?: string;
}) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true as const,
  };

  switch (category) {
    case "motor-oils":
      // canistră de ulei
      return (
        <svg {...common}>
          <path d="M7 4h6l1.5 2H17a2 2 0 0 1 2 2v11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V8.5L7 6V4Z" />
          <path d="M7 4h6M12 11c1.3 1.7 2.2 2.9 2.2 4.1A2.2 2.2 0 0 1 12 17.3a2.2 2.2 0 0 1-2.2-2.2c0-1.2.9-2.4 2.2-4.1Z" />
        </svg>
      );
    case "hydraulic-oils":
      // piston hidraulic
      return (
        <svg {...common}>
          <rect x="4" y="10" width="9" height="8" rx="1.2" />
          <path d="M13 13h4M17 11.5v3M19.5 10.5v5M6.5 10V7.2A1.2 1.2 0 0 1 7.7 6h1.6a1.2 1.2 0 0 1 1.2 1.2V10M4 21h16" />
        </svg>
      );
    case "additives":
      // flacon cu picătură
      return (
        <svg {...common}>
          <path d="M10 3h4M10.8 3v3.2L7.6 11a5 5 0 0 0-.6 2.4V18a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-4.6a5 5 0 0 0-.6-2.4l-3.2-4.8V3" />
          <path d="M12 12.5c.9 1.2 1.5 2 1.5 2.9a1.5 1.5 0 0 1-3 0c0-.9.6-1.7 1.5-2.9Z" />
        </svg>
      );
    case "filters":
      // filtru cu pliuri
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="2.2" />
          <path d="M12 3.5v6.3M12 14.2v6.3M3.5 12h6.3M14.2 12h6.3M6 6l4.4 4.4M13.6 13.6 18 18M18 6l-4.4 4.4M10.4 13.6 6 18" />
        </svg>
      );
    case "body-parts":
      // siluetă auto
      return (
        <svg {...common}>
          <path d="M3 14.5 4.4 10a2 2 0 0 1 1.9-1.4h2.4l2.4-2.6a2 2 0 0 1 1.5-.6h3.1a2 2 0 0 1 1.8 1.1l1.5 3 1.6.6a2 2 0 0 1 1.4 1.9v2.5a1.5 1.5 0 0 1-1.5 1.5h-1" />
          <circle cx="7.5" cy="16.5" r="2" />
          <circle cx="16.5" cy="16.5" r="2" />
          <path d="M9.5 16.5h5M3 14.5v1a1.5 1.5 0 0 0 1.5 1.5h1" />
        </svg>
      );
    case "consumables":
      // spray + bidon
      return (
        <svg {...common}>
          <rect x="4" y="8" width="7" height="13" rx="1.2" />
          <path d="M5.8 8V6.2A1.2 1.2 0 0 1 7 5h1a1.2 1.2 0 0 1 1.2 1.2V8M7.5 3.5V5M14 21V11.8a2 2 0 0 1 .8-1.6l1.4-1a2 2 0 0 0 .8-1.6V6M13.5 6h7M15 3.8h4" />
          <path d="M14 14h6.5V21H14" />
        </svg>
      );
  }
}
