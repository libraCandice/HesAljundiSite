interface Translations {
  [key: string]: string | Translations
}

export type SupportedLanguage = "en" | "fr" | "es" | "de" | "ar" | "zh"

export const availableLanguages = [
  { name: "English", code: "en" },
  { name: "Français", code: "fr" },
  { name: "Español", code: "es" },
  { name: "Deutsch", code: "de" },
  { name: "العربية", code: "ar" },
  { name: "中文", code: "zh" },
]

// Define the supported languages
export const supportedLanguages = ["en", "es", "fr", "de", "ar", "zh"]

// Default language
export const defaultLanguage = "en"

// Get the current language from localStorage or use default
export const getCurrentLanguage = (): string => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("language") || defaultLanguage
  }
  return defaultLanguage
}

// Set the current language in localStorage
export const setCurrentLanguage = (language: string): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem("language", language)
  }
}

// Load translations for a specific language
export const loadTranslations = async (language: string = getCurrentLanguage()): Promise<Record<string, any>> => {
  try {
    const translations = await fetch(`/locales/${language}.json`).then((res) => res.json())
    return translations
  } catch (error) {
    console.error(`Failed to load translations for ${language}:`, error)
    // Fallback to English if the requested language fails to load
    if (language !== defaultLanguage) {
      return loadTranslations(defaultLanguage)
    }
    // Return an empty object if even the default language fails
    return {}
  }
}

// Translate a key using the current translations
export const translate = (key: string, translations: Record<string, any>): string => {
  // Split the key by dots to navigate the nested structure
  const keys = key.split(".")
  let result = translations

  // Navigate through the nested structure
  for (const k of keys) {
    if (result && typeof result === "object" && k in result) {
      result = result[k]
    } else {
      // Return the key if translation is not found
      return key
    }
  }

  return typeof result === "string" ? result : key
}

// A hook to use translations in React components
export const useTranslation = (translations: Record<string, any>) => {
  return {
    t: (key: string) => translate(key, translations),
    currentLanguage: getCurrentLanguage(),
    changeLanguage: setCurrentLanguage,
    supportedLanguages,
  }
}

