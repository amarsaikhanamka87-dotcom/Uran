import { Instrument_Serif } from "next/font/google";

// Instrument Serif has no Cyrillic: `font-editorial` falls back to Cormorant Garamond (atelierFonts) for Mongolian.
const editorial = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  // No metric-matched local fallback: it would catch Cyrillic before Cormorant Garamond does.
  adjustFontFallback: false,
  fallback: [],
});

/** Class name that defines the home page's display serif (`--font-instrument`). */
export const siteFontClass = editorial.variable;
