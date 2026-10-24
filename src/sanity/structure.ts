import { StructureResolver } from "sanity/structure";
import { defaultLocale, localeMeta, locales } from "@/i18n/config";

// One fixed document per language: the default language keeps the original ID, the others get a suffix.
const docId = (type: string, locale: (typeof locales)[number]) => (locale === defaultLocale ? type : `${type}-${locale}`);

export const structure: StructureResolver = (S) => {
  const perLanguage = (type: string, title: string) =>
    S.listItem()
      .title(title)
      .id(type)
      .child(
        S.list()
          .title(title)
          .items(
            locales.map((locale) =>
              S.listItem()
                .title(localeMeta[locale].name)
                .id(docId(type, locale))
                .schemaType(type)
                .child(S.document().schemaType(type).documentId(docId(type, locale)))
            )
          )
      );

  return S.list()
    .title("İçerik")
    .items([
      S.listItem()
        .title("⚙️ Global Ayarlar")
        .child(
          S.list().title("Global Ayarlar").items([
            S.listItem().title("Site Ayarları").id("siteSettings").schemaType("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            perLanguage("navigation", "Navigasyon"),
          ])
        ),
      S.divider(),
      perLanguage("homePage", "🏠 Ana Sayfa"),
      S.divider(),
      S.documentTypeListItem("pricingPlan").title("💰 Fiyat Planları"),
      S.documentTypeListItem("announcement").title("📢 Duyurular"),
    ]);
};
