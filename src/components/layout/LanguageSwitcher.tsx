import { Locale, localeMeta, localePath, locales } from "@/i18n/config";
import { cn } from "@/lib/utils";

// Plain anchors on purpose: switching language swaps the whole <html> tree, so a full navigation is the safest transition.
export function LanguageSwitcher({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  return (
    <ul aria-label={label} className={cn("flex items-center gap-3 font-display text-sm font-bold uppercase tracking-wide", className)}>
      {locales.map((l) => (
        <li key={l}>
          <a
            href={localePath(l)}
            hrefLang={l}
            lang={l}
            title={localeMeta[l].name}
            aria-label={localeMeta[l].name}
            aria-current={l === locale ? "true" : undefined}
            className={cn("transition-colors hover:text-foreground", l === locale ? "text-primary" : "text-muted-foreground")}
          >
            {l}
          </a>
        </li>
      ))}
    </ul>
  );
}
