import { defineField } from "sanity";
import { defaultLocale, localeMeta, locales } from "@/i18n/config";

/** Document-level language marker. Singletons get one fixed document per language, so the value is locked there. */
export const languageField = (readOnly: boolean) =>
  defineField({
    name: "language",
    title: "Dil",
    type: "string",
    options: { list: locales.map((l) => ({ title: localeMeta[l].name, value: l })), layout: "radio" },
    initialValue: defaultLocale,
    readOnly,
    validation: (Rule) => Rule.required(),
  });
