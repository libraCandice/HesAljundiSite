"use client"

import { useState } from "react"
import { Globe, Check, Save } from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const languages = [
  { id: "en", name: "English", flag: "🇺🇸", default: true },
  { id: "ar", name: "Arabic", flag: "🇸🇦" },
  { id: "fr", name: "French", flag: "🇫🇷" },
  { id: "es", name: "Spanish", flag: "🇪🇸" },
  { id: "de", name: "German", flag: "🇩🇪" },
  { id: "zh", name: "Chinese", flag: "🇨🇳" },
]

export default function LanguageSettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState("en")

  return (
    <>
      <MainNav />
      <div className="flex flex-1">
        <Sidebar className={sidebarOpen ? "" : "hidden"} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "Language Settings", href: "/language-settings" }]} />
            <div className="flex items-center">
              <Globe className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Language Settings</h1>
            </div>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Application Language</CardTitle>
                <CardDescription>Choose your preferred language for the application interface</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <RadioGroup
                    defaultValue="en"
                    value={selectedLanguage}
                    onValueChange={setSelectedLanguage}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {languages.map((language) => (
                      <div
                        key={language.id}
                        className={`flex items-center space-x-2 rounded-md border p-4 cursor-pointer ${
                          selectedLanguage === language.id ? "border-primary bg-primary/5" : ""
                        }`}
                      >
                        <RadioGroupItem value={language.id} id={language.id} />
                        <div className="flex flex-1 items-center justify-between">
                          <Label htmlFor={language.id} className="flex items-center gap-2 cursor-pointer">
                            <span className="text-xl">{language.flag}</span>
                            <span>{language.name}</span>
                          </Label>
                          {language.default && (
                            <span className="text-xs text-muted-foreground flex items-center">
                              <Check className="h-3 w-3 mr-1" /> Default
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </RadioGroup>

                  <div className="space-y-2">
                    <Label htmlFor="date-format">Date Format</Label>
                    <Select defaultValue="dd-mm-yyyy">
                      <SelectTrigger id="date-format">
                        <SelectValue placeholder="Select date format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dd-mm-yyyy">DD-MM-YYYY</SelectItem>
                        <SelectItem value="mm-dd-yyyy">MM-DD-YYYY</SelectItem>
                        <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time-format">Time Format</Label>
                    <Select defaultValue="24h">
                      <SelectTrigger id="time-format">
                        <SelectValue placeholder="Select time format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12h">12-hour (AM/PM)</SelectItem>
                        <SelectItem value="24h">24-hour</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Regional Settings</CardTitle>
                <CardDescription>Configure regional preferences for the application</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Time Zone</Label>
                    <Select defaultValue="ast">
                      <SelectTrigger id="timezone">
                        <SelectValue placeholder="Select time zone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ast">Arabia Standard Time (AST)</SelectItem>
                        <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
                        <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
                        <SelectItem value="pst">Pacific Standard Time (PST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="number-format">Number Format</Label>
                    <Select defaultValue="comma">
                      <SelectTrigger id="number-format">
                        <SelectValue placeholder="Select number format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="comma">1,234.56</SelectItem>
                        <SelectItem value="dot">1.234,56</SelectItem>
                        <SelectItem value="space">1 234,56</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select defaultValue="sar">
                      <SelectTrigger id="currency">
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sar">Saudi Riyal (SAR)</SelectItem>
                        <SelectItem value="usd">US Dollar (USD)</SelectItem>
                        <SelectItem value="eur">Euro (EUR)</SelectItem>
                        <SelectItem value="gbp">British Pound (GBP)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Save Changes</Button>
              </CardFooter>
            </Card>
          </div>
        </main>
      </div>
    </>
  )
}

