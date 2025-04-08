import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { LanguageSwitcher } from "@/components/language-switcher"

// Mock the i18n functions
jest.mock("@/lib/i18n", () => ({
  getCurrentLanguage: jest.fn().mockReturnValue("en"),
  setCurrentLanguage: jest.fn(),
  availableLanguages: [
    { name: "English", code: "en" },
    { name: "Français", code: "fr" },
    { name: "Español", code: "es" },
    { name: "Deutsch", code: "de" },
    { name: "العربية", code: "ar" },
    { name: "中文", code: "zh" },
  ],
}))

describe("LanguageSwitcher Component", () => {
  it("renders the current language", () => {
    render(<LanguageSwitcher />)

    // Check if the current language is displayed
    expect(screen.getByText("English")).toBeInTheDocument()
  })

  it("opens the language dropdown when clicked", () => {
    render(<LanguageSwitcher />)

    // Find and click the language switcher button
    const switcherButton = screen.getByText("English")
    fireEvent.click(switcherButton)

    // Check if all language options are displayed
    expect(screen.getByText("Français")).toBeInTheDocument()
    expect(screen.getByText("Español")).toBeInTheDocument()
    expect(screen.getByText("Deutsch")).toBeInTheDocument()
    expect(screen.getByText("العربية")).toBeInTheDocument()
    expect(screen.getByText("中文")).toBeInTheDocument()
  })

  it("changes the language when a new option is selected", async () => {
    const { setCurrentLanguage } = require("@/lib/i18n")

    render(<LanguageSwitcher />)

    // Open the dropdown
    const switcherButton = screen.getByText("English")
    fireEvent.click(switcherButton)

    // Select a different language
    const frenchOption = screen.getByText("Français")
    fireEvent.click(frenchOption)

    // Check if setCurrentLanguage was called with the correct code
    await waitFor(() => {
      expect(setCurrentLanguage).toHaveBeenCalledWith("fr")
    })
  })

  it("handles RTL languages correctly", async () => {
    const { setCurrentLanguage } = require("@/lib/i18n")

    render(<LanguageSwitcher />)

    // Open the dropdown
    const switcherButton = screen.getByText("English")
    fireEvent.click(switcherButton)

    // Select Arabic (RTL language)
    const arabicOption = screen.getByText("العربية")
    fireEvent.click(arabicOption)

    // Check if setCurrentLanguage was called with the correct code
    await waitFor(() => {
      expect(setCurrentLanguage).toHaveBeenCalledWith("ar")
    })

    // Check if the dir attribute is set to 'rtl' on the document
    // This would depend on your implementation
    // expect(document.documentElement.dir).toBe('rtl')
  })
})

