"use client"

import { useState, useEffect } from "react"
import { Check, ChevronsUpDown, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { supportedLanguages, getCurrentLanguage, setCurrentLanguage } from "@/lib/i18n"

// Language names mapping
const languageNames: Record<string, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  ar: "العربية",
  zh: "中文",
}

export function LanguageSwitcher() {
  const [open, setOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage())

  // Update the component state when the language changes
  useEffect(() => {
    setCurrentLang(getCurrentLanguage())
  }, [])

  const handleLanguageChange = (language: string) => {
    setCurrentLanguage(language)
    setCurrentLang(language)
    setOpen(false)

    // Reload the page to apply the new language
    // In a more sophisticated app, you might want to update the translations without reloading
    window.location.reload()
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className="w-[180px] justify-between">
          <Globe className="mr-2 h-4 w-4" />
          {languageNames[currentLang] || currentLang}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px]">
        <Command>
          <CommandInput placeholder="Search language..." />
          <CommandList>
            <CommandEmpty>No language found.</CommandEmpty>
            <CommandGroup>
              {supportedLanguages.map((lang) => (
                <CommandItem key={lang} value={lang} onSelect={() => handleLanguageChange(lang)}>
                  <Check className={cn("mr-2 h-4 w-4", currentLang === lang ? "opacity-100" : "opacity-0")} />
                  {languageNames[lang] || lang}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

