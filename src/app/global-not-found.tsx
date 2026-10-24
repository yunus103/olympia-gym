import Link from "next/link";
import "./globals.css";
import { Button } from "@/components/ui/button";
import { fontClasses } from "@/lib/fonts";
import { getDictionary } from "@/i18n/dictionaries";

// Rendered for any URL outside the localized routes. No locale is known here, so it uses the default language.
export default function GlobalNotFound() {
  const dict = getDictionary("tr").notFound;

  return (
    <html lang="tr" className={fontClasses.tr}>
      <body>
        <div className="flex min-h-dvh flex-col items-center justify-center gap-8 bg-background bg-honeycomb px-4 text-center">
          <p className="font-display text-[10rem] font-black leading-none tracking-tight text-primary sm:text-[14rem]">404</p>
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">{dict.title}</h1>
            <p className="mx-auto max-w-sm text-muted-foreground">{dict.text}</p>
          </div>
          <Button size="lg" render={<Link href="/" prefetch={false} />}>
            {dict.home}
          </Button>
        </div>
      </body>
    </html>
  );
}
