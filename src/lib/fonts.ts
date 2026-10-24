import { Archivo, Big_Shoulders, Inter, Oswald } from "next/font/google";
import { Locale } from "@/i18n/config";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
});

const bigShoulders = Big_Shoulders({
  axes: ["opsz"],
  // next/font has no metric table for this family yet; disable to silence the build warning
  adjustFontFallback: false,
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
});

// Archivo and Big Shoulders have no Cyrillic glyphs, so Russian pages swap in a Cyrillic-capable pair under the same CSS variables.
// preload is off so Turkish/English visitors never fetch these.
const inter = Inter({ subsets: ["cyrillic", "latin"], variable: "--font-sans", preload: false });
const oswald = Oswald({ subsets: ["cyrillic", "latin"], variable: "--font-display", preload: false });

const latin = `${archivo.variable} ${bigShoulders.variable}`;

export const fontClasses: Record<Locale, string> = {
  tr: latin,
  en: latin,
  ru: `${inter.variable} ${oswald.variable}`,
};
