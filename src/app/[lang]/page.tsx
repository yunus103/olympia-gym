import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { homePageQuery, pricingPlansQuery } from "@/sanity/lib/queries";
import { buildMetadata, getLayoutData } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath, toLocale } from "@/i18n/config";
import { HeroSection } from "@/components/home/HeroSection";
import { InfoStrip } from "@/components/home/InfoStrip";
import { GallerySection } from "@/components/home/GallerySection";
import { PricingSection } from "@/components/home/PricingSection";
import { AboutSection } from "@/components/home/AboutSection";
import { TeamSection } from "@/components/home/TeamSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { LocationSection } from "@/components/home/LocationSection";
import { HomePage as HomePageType, PricingPlan } from "@/types";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = toLocale((await params).lang);
  const data = await cachedFetch<HomePageType>(homePageQuery, { lang: locale }, { next: { tags: ["home"] } });
  return buildMetadata({
    locale,
    canonicalPath: localePath(locale),
    pageSeo: data?.seo,
  });
}

// Sections are added one by one (see docs/implementation-plan.md step 5).
export default async function HomePage({ params }: PageProps) {
  const locale = toLocale((await params).lang);
  const dict = getDictionary(locale);
  const [data, layout, plans] = await Promise.all([
    cachedFetch<HomePageType>(homePageQuery, { lang: locale }, { next: { tags: ["home"] } }),
    getLayoutData(locale),
    cachedFetch<PricingPlan[]>(pricingPlansQuery, { lang: locale }, { next: { tags: ["home"] } }),
  ]);

  return (
    <div className="flex flex-col w-full">
      <HeroSection data={data} labels={dict.hero} />
      <InfoStrip settings={layout?.settings} dict={dict} />
      <GallerySection
        title={data?.galleryTitle}
        subtitle={data?.gallerySubtitle}
        siteName={layout?.settings?.siteName}
        items={data?.galleryItems}
        labels={dict.gallery}
      />
      <PricingSection data={data} plans={plans} whatsappNumber={layout?.settings?.contactInfo?.whatsappNumber} locale={locale} />
      <AboutSection data={data} />
      <TeamSection data={data} />
      <ReviewsSection data={data} settings={layout?.settings} locale={locale} dict={dict} />
      <FaqSection data={data} />
      <LocationSection data={data} settings={layout?.settings} dict={dict} />
    </div>
  );
}
