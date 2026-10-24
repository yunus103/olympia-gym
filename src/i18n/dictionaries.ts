import type { Locale } from "./config";
import type { GalleryCategory } from "@/types";

// UI chrome only (labels, aria texts). Page content lives in Sanity, one document per language.
const tr = {
  nav: { main: "Ana menü", mobile: "Mobil menü", menu: "Menü", open: "Menüyü aç", close: "Menüyü kapat", footer: "Footer menü" },
  language: "Dil",
  whatsapp: "WhatsApp",
  whatsappAria: "WhatsApp ile iletişime geç",
  address: "Adres",
  contact: "İletişim",
  hours: {
    title: "Çalışma Saatleri",
    section: "Çalışma saatleri ve iletişim",
    everyDay: "Her gün",
    closed: "Kapalı",
    days: { monday: "Pazartesi", tuesday: "Salı", wednesday: "Çarşamba", thursday: "Perşembe", friday: "Cuma", saturday: "Cumartesi", sunday: "Pazar" },
    daysShort: { monday: "Pzt", tuesday: "Sal", wednesday: "Çar", thursday: "Per", friday: "Cum", saturday: "Cmt", sunday: "Paz" },
  },
  gallery: {
    all: "Tümü",
    category: "Kategori",
    more: "Daha Fazla Göster",
    enlarge: "büyüt",
    enlargePhoto: "Fotoğrafı büyüt",
    alt: "galeri",
    categories: { freeWeights: "Serbest Ağırlık", machines: "Makineler", cardio: "Kardiyo", general: "Genel" } satisfies Record<GalleryCategory, string>,
    lightbox: { title: "Galeri", close: "Kapat", prev: "Önceki", next: "Sonraki" },
  },
  reviews: { onGoogle: "Google'da {count} yorum", translatedNote: "" },
  hero: {
    dragHint: "Karakteri sağa-sola sürükleyerek döndür",
    exercise: "Egzersiz",
    reps: "Tekrar sayısı",
    exercises: {
      bicep: { label: "Biceps", title: "Biceps Curl", muscle: "Biceps brachii", note: "Kol kalınlığı ve çekiş gücü" },
      frontraise: { label: "Omuz", title: "Front Raise", muscle: "Ön deltoid", note: "Omuz genişliği ve duruş" },
      squat: { label: "Bacak", title: "Squat", muscle: "Quadriceps · Gluteus", note: "Tüm vücut gücünün temeli" },
    },
  },
  announcementClose: "Duyuruyu kapat",
  credit: "Tasarım ve Geliştirme",
  notFound: { title: "Bu sayfa yok", text: "Adres hatalı ya da sayfa kaldırılmış olabilir.", home: "Ana Sayfa" },
  error: {
    title: "Bir şeyler yanlış gitti",
    text: "Beklenmedik bir hata oluştu. Sayfayı yenilemeyi deneyebilir veya ana sayfaya dönebilirsiniz.",
    retry: "Tekrar Dene",
    home: "Ana Sayfaya Dön",
  },
};

export type Dictionary = typeof tr;

const en: Dictionary = {
  nav: { main: "Main menu", mobile: "Mobile menu", menu: "Menu", open: "Open menu", close: "Close menu", footer: "Footer menu" },
  language: "Language",
  whatsapp: "WhatsApp",
  whatsappAria: "Contact us on WhatsApp",
  address: "Address",
  contact: "Contact",
  hours: {
    title: "Opening Hours",
    section: "Opening hours and contact",
    everyDay: "Every day",
    closed: "Closed",
    days: { monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday", thursday: "Thursday", friday: "Friday", saturday: "Saturday", sunday: "Sunday" },
    daysShort: { monday: "Mon", tuesday: "Tue", wednesday: "Wed", thursday: "Thu", friday: "Fri", saturday: "Sat", sunday: "Sun" },
  },
  gallery: {
    all: "All",
    category: "Category",
    more: "Show More",
    enlarge: "enlarge",
    enlargePhoto: "Enlarge photo",
    alt: "gallery",
    categories: { freeWeights: "Free Weights", machines: "Machines", cardio: "Cardio", general: "General" },
    lightbox: { title: "Gallery", close: "Close", prev: "Previous", next: "Next" },
  },
  reviews: { onGoogle: "{count} reviews on Google", translatedNote: "Reviews were originally written in Turkish on Google and translated for this page." },
  hero: {
    dragHint: "Drag left or right to rotate the character",
    exercise: "Exercise",
    reps: "Rep count",
    exercises: {
      bicep: { label: "Biceps", title: "Biceps Curl", muscle: "Biceps brachii", note: "Arm size and pulling strength" },
      frontraise: { label: "Shoulders", title: "Front Raise", muscle: "Front deltoid", note: "Shoulder width and posture" },
      squat: { label: "Legs", title: "Squat", muscle: "Quadriceps · Glutes", note: "The foundation of full-body strength" },
    },
  },
  announcementClose: "Dismiss announcement",
  credit: "Design & Development",
  notFound: { title: "Page not found", text: "The address may be wrong or the page may have been removed.", home: "Home" },
  error: {
    title: "Something went wrong",
    text: "An unexpected error occurred. You can try refreshing the page or go back to the home page.",
    retry: "Try Again",
    home: "Back to Home",
  },
};

const ru: Dictionary = {
  nav: { main: "Главное меню", mobile: "Мобильное меню", menu: "Меню", open: "Открыть меню", close: "Закрыть меню", footer: "Меню в подвале" },
  language: "Язык",
  whatsapp: "WhatsApp",
  whatsappAria: "Написать в WhatsApp",
  address: "Адрес",
  contact: "Контакты",
  hours: {
    title: "Часы работы",
    section: "Часы работы и контакты",
    everyDay: "Каждый день",
    closed: "Закрыто",
    days: { monday: "Понедельник", tuesday: "Вторник", wednesday: "Среда", thursday: "Четверг", friday: "Пятница", saturday: "Суббота", sunday: "Воскресенье" },
    daysShort: { monday: "Пн", tuesday: "Вт", wednesday: "Ср", thursday: "Чт", friday: "Пт", saturday: "Сб", sunday: "Вс" },
  },
  gallery: {
    all: "Все",
    category: "Категория",
    more: "Показать ещё",
    enlarge: "увеличить",
    enlargePhoto: "Увеличить фото",
    alt: "галерея",
    categories: { freeWeights: "Свободные веса", machines: "Тренажёры", cardio: "Кардио", general: "Общее" },
    lightbox: { title: "Галерея", close: "Закрыть", prev: "Назад", next: "Вперёд" },
  },
  reviews: { onGoogle: "{count} отзывов в Google", translatedNote: "Отзывы написаны на турецком языке в Google и переведены для этой страницы." },
  hero: {
    dragHint: "Проведите влево или вправо, чтобы повернуть персонажа",
    exercise: "Упражнение",
    reps: "Количество повторений",
    exercises: {
      bicep: { label: "Бицепс", title: "Сгибание на бицепс", muscle: "Двуглавая мышца плеча", note: "Объём рук и сила тяги" },
      frontraise: { label: "Плечи", title: "Подъём рук вперёд", muscle: "Передняя дельта", note: "Ширина плеч и осанка" },
      squat: { label: "Ноги", title: "Приседания", muscle: "Квадрицепс · Ягодичные", note: "Основа силы всего тела" },
    },
  },
  announcementClose: "Закрыть объявление",
  credit: "Дизайн и разработка",
  notFound: { title: "Страница не найдена", text: "Возможно, адрес указан неверно или страница была удалена.", home: "Главная" },
  error: {
    title: "Что-то пошло не так",
    text: "Произошла непредвиденная ошибка. Обновите страницу или вернитесь на главную.",
    retry: "Повторить",
    home: "На главную",
  },
};

const dictionaries: Record<Locale, Dictionary> = { tr, en, ru };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
