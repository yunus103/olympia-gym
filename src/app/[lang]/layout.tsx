import type { Metadata } from "next";
import "../globals.css";
import { buildMetadata, getLayoutData } from "@/lib/seo";
import { fontClasses } from "@/lib/fonts";
import { cachedFetch } from "@/sanity/lib/client";
import { announcementsQuery } from "@/sanity/lib/queries";
import { formatOpeningHours } from "@/lib/openingHours";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath, locales, toLocale } from "@/i18n/config";

import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { JsonLd, healthClubJsonLd, websiteJsonLd } from "@/components/seo/JsonLd";
import NextTopLoader from "nextjs-toploader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Announcement } from "@/types";

type LangParams = { params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = toLocale((await params).lang);
  return buildMetadata({ locale, canonicalPath: localePath(locale) });
}

export default async function LangLayout({ children, params }: { children: React.ReactNode } & LangParams) {
  const locale = toLocale((await params).lang);
  const dict = getDictionary(locale);
  const [data, announcements] = await Promise.all([
    getLayoutData(locale),
    cachedFetch<Announcement[]>(announcementsQuery, { lang: locale }, { next: { tags: ["layout"] } }),
  ]);
  const settings = data?.settings;
  const contact = settings?.contactInfo;
  const hours = formatOpeningHours(settings?.openingHours, dict.hours);

  return (
    <html lang={locale} className={fontClasses[locale]} suppressHydrationWarning>
      <body>
        <noscript>
          <style>{`[data-fade-in]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {/* Sayfa geçişlerinde üstte ince ilerleme çubuğu — marka rengi kullanır */}
        <NextTopLoader color="var(--primary)" height={3} showSpinner={false} shadow={false} speed={200} crawlSpeed={200} />
        {settings?.gtmId && <GoogleTagManager gtmId={settings.gtmId} />}
        {settings?.gaId && <GoogleAnalytics gaId={settings.gaId} />}
        <JsonLd data={healthClubJsonLd(settings, locale)} />
        <JsonLd data={websiteJsonLd(settings, locale)} />

        <div className="fixed inset-x-0 top-0 z-40">
          <Header
            siteName={settings?.siteName}
            logo={settings?.logo}
            links={data?.navigation?.headerLinks}
            whatsappNumber={contact?.whatsappNumber}
            phone={contact?.phone}
            hoursLine={hours.length === 1 ? `${hours[0].label} ${hours[0].value}` : undefined}
            locale={locale}
            labels={dict}
          />
        </div>
        <main>{children}</main>
        <AnnouncementBar items={announcements ?? []} closeLabel={dict.announcementClose} />
        {settings && <Footer settings={settings} navigation={data.navigation} locale={locale} dict={dict} />}
        {contact?.whatsappNumber && <WhatsAppButton number={contact.whatsappNumber} label={dict.whatsappAria} />}
      </body>
    </html>
  );
}
