import type { Region } from "./types";

/**
 * Search markets surfaced in the region picker.
 *
 * Curated subset of the SERP regions users actually pick — major English
 * markets, Western Europe, the largest LATAM/APAC/MENA economies, plus a
 * handful of emerging-market English locales. Not exhaustive; expand as
 * real usage demands.
 *
 * Codes use ISO 3166-1 alpha-2 (note: UK is "GB", consistent with what
 * most SERP APIs accept). Flags are emoji — works everywhere except the
 * Windows desktop sans-serif fallback (acceptable trade-off for now).
 *
 * Sorted alphabetically by `label` for findability in the dropdown.
 */
export const REGIONS: Region[] = [
  { code: "AE", flag: "🇦🇪", label: "United Arab Emirates" },
  { code: "AU", flag: "🇦🇺", label: "Australia" },
  { code: "BR", flag: "🇧🇷", label: "Brazil" },
  { code: "CA", flag: "🇨🇦", label: "Canada" },
  { code: "DE", flag: "🇩🇪", label: "Germany" },
  { code: "ES", flag: "🇪🇸", label: "Spain" },
  { code: "FR", flag: "🇫🇷", label: "France" },
  { code: "GB", flag: "🇬🇧", label: "United Kingdom" },
  { code: "ID", flag: "🇮🇩", label: "Indonesia" },
  { code: "IN", flag: "🇮🇳", label: "India" },
  { code: "IT", flag: "🇮🇹", label: "Italy" },
  { code: "JP", flag: "🇯🇵", label: "Japan" },
  { code: "KR", flag: "🇰🇷", label: "South Korea" },
  { code: "MX", flag: "🇲🇽", label: "Mexico" },
  { code: "NG", flag: "🇳🇬", label: "Nigeria" },
  { code: "NL", flag: "🇳🇱", label: "Netherlands" },
  { code: "PH", flag: "🇵🇭", label: "Philippines" },
  { code: "PL", flag: "🇵🇱", label: "Poland" },
  { code: "SE", flag: "🇸🇪", label: "Sweden" },
  { code: "SG", flag: "🇸🇬", label: "Singapore" },
  { code: "TR", flag: "🇹🇷", label: "Turkey" },
  { code: "US", flag: "🇺🇸", label: "United States" },
  { code: "ZA", flag: "🇿🇦", label: "South Africa" },
];

/** Region selected by default on first load. */
export const DEFAULT_REGION: Region =
  REGIONS.find((r) => r.code === "US") ?? REGIONS[0];

/** Lookup by ISO code. Returns `DEFAULT_REGION` if the code is unknown. */
export function findRegion(code: string): Region {
  return REGIONS.find((r) => r.code === code.toUpperCase()) ?? DEFAULT_REGION;
}
