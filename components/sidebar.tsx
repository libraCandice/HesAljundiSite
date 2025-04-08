"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AlertTriangle,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  Home,
  MapPin,
  ParkingMeterIcon as Meter,
  Settings,
  Wrench,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

interface SidebarProps {
  className?: string
}

interface SidebarItem {
  title: string
  icon: React.ElementType
  href: string
  items?: { title: string; href: string }[]
}

const sidebarItems: SidebarItem[] = [
  {
    title: "Dashboard",
    icon: Home,
    href: "/dashboard",
  },
  {
    title: "Meters",
    icon: Meter,
    href: "/meter-management",
    items: [
      { title: "All Meters", href: "/meter-management" },
      { title: "Active Meters", href: "/meter-management/active" },
      { title: "Inactive Meters", href: "/meter-management/inactive" },
      { title: "New Installations", href: "/meter-management/new" },
      { title: "Replacements", href: "/meter-management/replacements" },
    ],
  },
  {
    title: "Commands",
    icon: Settings,
    href: "/remote-commands",
    items: [
      { title: "Pending Commands", href: "/remote-commands/pending" },
      { title: "In Progress", href: "/remote-commands/in-progress" },
      { title: "Completed", href: "/remote-commands/completed" },
      { title: "Failed", href: "/remote-commands/failed" },
    ],
  },
  {
    title: "Alerts",
    icon: AlertTriangle,
    href: "/alerts",
    items: [
      { title: "All Alerts", href: "/alerts" },
      { title: "Critical", href: "/alerts/critical" },
      { title: "Warning", href: "/alerts/warning" },
      { title: "Information", href: "/alerts/info" },
    ],
  },
  {
    title: "Work Orders",
    icon: Wrench,
    href: "/work-order-management",
    items: [
      { title: "All Work Orders", href: "/work-order-management" },
      { title: "Pending", href: "/work-order-management/pending" },
      { title: "In Progress", href: "/work-order-management/in-progress" },
      { title: "Completed", href: "/work-order-management/completed" },
    ],
  },
  {
    title: "Reports",
    icon: BarChart3,
    href: "/reporting",
    items: [
      { title: "Consumption", href: "/reporting/consumption" },
      { title: "Performance", href: "/reporting/performance" },
      { title: "Alerts", href: "/reporting/alerts" },
      { title: "Custom Reports", href: "/reporting/custom" },
    ],
  },
  {
    title: "Map View",
    icon: MapPin,
    href: "/map",
  },
  {
    title: "History",
    icon: Clock,
    href: "/history",
  },
]

// Make the sidebar more responsive and fix dark mode issues

// Update the sidebar component to be more responsive
export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState(false)
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({})

  const toggleItem = (title: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  return (
    <div
      className={cn(
        "relative flex flex-col border-r bg-background transition-all duration-300",
        expanded ? "w-64" : "w-[70px]",
        className,
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-3 top-6 z-10 h-6 w-6 rounded-full border bg-background p-0 shadow-md"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? <ChevronLeft className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
      </Button>

      <ScrollArea className="flex-1 pt-3">
        <div className="px-3 py-2">
          <div className="mb-6 flex items-center px-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <span className={cn("ml-2 text-sm font-medium", !expanded && "hidden")}>Filters</span>
          </div>
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <div key={item.title} className="space-y-1">
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                    pathname === item.href ? "bg-accent text-accent-foreground" : "transparent",
                    !item.items && "transition-colors",
                  )}
                  onClick={() => item.items && toggleItem(item.title)}
                >
                  <item.icon className="mr-2 h-5 w-5" />
                  <span className={cn("flex-1", !expanded && "hidden")}>{item.title}</span>
                  {item.items && expanded && (
                    <ChevronRight
                      className={cn("h-4 w-4 transition-transform", openItems[item.title] && "rotate-90 transform")}
                    />
                  )}
                </Link>
                {item.items && openItems[item.title] && expanded && (
                  <div className="ml-6 mt-1 space-y-1">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        className={cn(
                          "flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors",
                          pathname === subItem.href ? "bg-accent/50 text-accent-foreground" : "transparent",
                        )}
                      >
                        <span>{subItem.title}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </ScrollArea>
    </div>
  )
}

