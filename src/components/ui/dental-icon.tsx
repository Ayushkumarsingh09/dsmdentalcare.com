import { cn } from "@/lib/utils";

type DentalIconName =
  | "digital-xray"
  | "cad-cam"
  | "dental-unit"
  | "comfort-care"
  | "experienced-team"
  | "advanced-tech"
  | "family-care"
  | "scheduling"
  | "insurance"
  | "patient-comfort";

interface DentalIconProps {
  name: DentalIconName;
  className?: string;
}

export function DentalIcon({ name, className }: DentalIconProps) {
  const shared = cn("h-10 w-10", className);

  switch (name) {
    case "digital-xray":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <rect x="6" y="8" width="36" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
          <path
            d="M18 30c0-4 2.5-8 6-8s6 4 6 8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M24 22v4M21 24h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="34" cy="14" r="3" fill="currentColor" opacity="0.35" />
        </svg>
      );
    case "cad-cam":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <path
            d="M10 34l8-18h12l8 18H10z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M18 16l3-6h6l3 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M8 34h32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="36" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "dental-unit":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <path
            d="M14 36V18a4 4 0 014-4h12a4 4 0 014 4v18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M12 36h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M30 14h8v6a2 2 0 01-2 2h-4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="2" fill="currentColor" />
        </svg>
      );
    case "comfort-care":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <path
            d="M24 36c-8 0-14-5.5-14-12 0-4.5 3-8.5 7.5-10.2C18 10.5 20.5 8 24 8s6 2.5 6.5 5.8C35 15.5 38 19.5 38 24c0 6.5-6 12-14 12z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M18 24c1.5 2 4 3 6 3s4.5-1 6-3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "experienced-team":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <circle cx="24" cy="16" r="5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M14 36c0-5.5 4.5-9 10-9s10 3.5 10 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="36" cy="18" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M36 24c3 0 5 2 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="18" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 29c0-3 2-5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "advanced-tech":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <rect x="8" y="10" width="32" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="M16 34h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 34v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M16 22l4-4 4 4 8-8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "family-care":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <path
            d="M10 20h28v16a2 2 0 01-2 2H12a2 2 0 01-2-2V20z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M18 20V14a6 6 0 0112 0v6" stroke="currentColor" strokeWidth="2" />
          <path
            d="M20 30c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "scheduling":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <rect x="8" y="10" width="32" height="30" rx="4" stroke="currentColor" strokeWidth="2" />
          <path d="M8 18h32" stroke="currentColor" strokeWidth="2" />
          <path d="M16 8v6M32 8v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M18 26l3 3 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "insurance":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <path
            d="M24 6L8 14v12c0 10 6.5 15.5 16 18 9.5-2.5 16-8 16-18V14L24 6z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M18 24l4 4 8-8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "patient-comfort":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={shared} aria-hidden>
          <path
            d="M24 8c-6 0-10 4-10 9 0 3 1.5 5.5 4 7v10c0 2 1.5 4 6 4s6-2 6-4V24c2.5-1.5 4-4 4-7 0-5-4-9-10-9z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M18 20h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 24h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export type { DentalIconName };
