import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import moment from "moment";
import "moment/locale/zh-cn";
import "moment/locale/zh-tw";
import { defaultNS, resources } from "./locales/resources";

const DEFAULT_LANGUAGE = "zh";
const supportedLanguages = Object.keys(resources);
const storedLanguage = localStorage.getItem("i18nextLng");

function normalizeLanguage(lang = DEFAULT_LANGUAGE) {
  const normalizedLang = (lang || DEFAULT_LANGUAGE).toLowerCase();
  if (normalizedLang.startsWith("zh-tw")) return "zh-tw";
  if (normalizedLang.startsWith("zh")) return "zh";
  if (supportedLanguages.includes(normalizedLang)) return normalizedLang;
  return DEFAULT_LANGUAGE;
}

function syncLocale(lang = DEFAULT_LANGUAGE) {
  const normalizedLang = normalizeLanguage(lang);
  const momentLocale = normalizedLang.startsWith("zh-tw") ? "zh-tw" : "zh-cn";
  moment.locale(momentLocale);
  document.documentElement.lang = normalizedLang;
}

i18next
  // https://github.com/i18next/i18next-browser-languageDetector/blob/9efebe6ca0271c3797bc09b84babf1ba2d9b4dbb/src/index.js#L11
  .use(initReactI18next) // Initialize i18n for React
  .use(LanguageDetector)
  .init({
    lng: normalizeLanguage(storedLanguage),
    fallbackLng: DEFAULT_LANGUAGE,
    debug: import.meta.env.DEV,
    defaultNS,
    resources,
    lowerCaseLng: true,
    detection: {
      order: ["localStorage"],
      caches: ["localStorage"],
    },
    interpolation: {
      escapeValue: false,
    },
  });

syncLocale(i18next.language);
i18next.on("languageChanged", syncLocale);

export default i18next;
