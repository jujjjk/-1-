import i18n from "@/i18n";
import { resources as languages } from "@/locales/resources";

function normalizeLanguage(lang = "zh") {
  const normalizedLang = (lang || "zh").toLowerCase();
  if (normalizedLang.startsWith("zh-tw")) return "zh-tw";
  if (normalizedLang.startsWith("zh")) return "zh";
  return Object.keys(languages).includes(normalizedLang) ? normalizedLang : "zh";
}

export function useLanguageOptions() {
  const supportedLanguages = Object.keys(languages);
  const languageNames = new Intl.DisplayNames(["zh-Hans"], {
    type: "language",
  });
  const changeLanguage = (newLang = "zh") => {
    const normalizedLang = normalizeLanguage(newLang);
    if (!Object.keys(languages).includes(normalizedLang)) return false;
    i18n.changeLanguage(normalizedLang);
  };

  return {
    currentLanguage: normalizeLanguage(i18n.language),
    supportedLanguages,
    getLanguageName: (lang = "zh") => languageNames.of(lang),
    changeLanguage,
  };
}
