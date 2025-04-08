import { getCurrentLanguage, setCurrentLanguage, loadTranslations, translate, supportedLanguages } from "@/lib/i18n"

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString()
    },
    clear: () => {
      store = {}
    },
  }
})()

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
})

// Mock fetch
global.fetch = jest.fn().mockImplementation((url) => {
  if (url === "/locales/en.json") {
    return Promise.resolve({
      json: () =>
        Promise.resolve({
          common: {
            welcome: "Welcome",
            dashboard: "Dashboard",
          },
          meters: {
            title: "Water Meters",
            status: {
              active: "Active",
              inactive: "Inactive",
            },
          },
        }),
    })
  }

  if (url === "/locales/fr.json") {
    return Promise.resolve({
      json: () =>
        Promise.resolve({
          json: () =>
            Promise.resolve({
              common: {
                welcome: "Bienvenue",
                dashboard: "Tableau de bord",
              },
              meters: {
                title: "Compteurs d'eau",
                status: {
                  active: "Actif",
                  inactive: "Inactif",
                },
              },
            }),
        }),
    })
  }

  return Promise.reject(new Error("Not found"))
})

describe("i18n Library", () => {
  beforeEach(() => {
    localStorageMock.clear()
    jest.clearAllMocks()
  })

  describe("getCurrentLanguage", () => {
    it("returns the language from localStorage if available", () => {
      localStorageMock.setItem("language", "fr")
      expect(getCurrentLanguage()).toBe("fr")
    })

    it("returns the default language if none is set in localStorage", () => {
      expect(getCurrentLanguage()).toBe("en")
    })
  })

  describe("setCurrentLanguage", () => {
    it("sets the language in localStorage", () => {
      setCurrentLanguage("es")
      expect(localStorageMock.getItem("language")).toBe("es")
    })
  })

  describe("loadTranslations", () => {
    it("loads translations for the specified language", async () => {
      const translations = await loadTranslations("en")
      expect(translations).toEqual({
        common: {
          welcome: "Welcome",
          dashboard: "Dashboard",
        },
        meters: {
          title: "Water Meters",
          status: {
            active: "Active",
            inactive: "Inactive",
          },
        },
      })
    })

    it("falls back to default language if specified language fails to load", async () => {
      const translations = await loadTranslations("invalid-lang")
      expect(translations).toEqual({
        common: {
          welcome: "Welcome",
          dashboard: "Dashboard",
        },
        meters: {
          title: "Water Meters",
          status: {
            active: "Active",
            inactive: "Inactive",
          },
        },
      })
    })
  })

  describe("translate", () => {
    it("returns the translation for a simple key", () => {
      const translations = {
        common: {
          welcome: "Welcome",
        },
      }

      expect(translate("common.welcome", translations)).toBe("Welcome")
    })

    it("returns the translation for a nested key", () => {
      const translations = {
        meters: {
          status: {
            active: "Active",
          },
        },
      }

      expect(translate("meters.status.active", translations)).toBe("Active")
    })

    it("returns the key if translation is not found", () => {
      const translations = {
        common: {
          welcome: "Welcome",
        },
      }

      expect(translate("common.missing", translations)).toBe("common.missing")
    })
  })

  describe("supportedLanguages", () => {
    it("contains all supported language codes", () => {
      expect(supportedLanguages).toContain("en")
      expect(supportedLanguages).toContain("fr")
      expect(supportedLanguages).toContain("es")
      expect(supportedLanguages).toContain("de")
      expect(supportedLanguages).toContain("ar")
      expect(supportedLanguages).toContain("zh")
    })
  })
})

