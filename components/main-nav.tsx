"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Bell,
  ChevronDown,
  ClipboardList,
  Database,
  Disc,
  Globe,
  Grid,
  HardDrive,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Network,
  Settings,
  Shield,
  Terminal,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface NavItem {
  title: string
  href: string
  icon: React.ElementType
}

// Change the navItems array to remove "Management" from the tab names
const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Data",
    href: "/data-management",
    icon: Database,
  },
  {
    title: "Meters",
    href: "/meter-management",
    icon: HardDrive,
  },
  {
    title: "Valves",
    href: "/valve-management",
    icon: Disc,
  },
  {
    title: "Commands",
    href: "/remote-commands",
    icon: Terminal,
  },
  {
    title: "Network",
    href: "/network-management",
    icon: Network,
  },
  {
    title: "Work Orders",
    href: "/work-order-management",
    icon: ClipboardList,
  },
  {
    title: "Reports",
    href: "/reporting",
    icon: Grid,
  },
  {
    title: "Users",
    href: "/user-management",
    icon: Users,
  },
  {
    title: "System",
    href: "/system-admin",
    icon: Settings,
  },
]

export function MainNav() {
  const pathname = usePathname()
  const [notificationCount, setNotificationCount] = useState(5)
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  // Update the MainNav component to align tabs left and profile/notifications right
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background text-foreground shadow-sm">
      <div className="container flex h-14 items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex items-center">
          <div className="mr-4 flex items-center md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <button className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground focus:outline-none">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 py-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent",
                        pathname === item.href ? "bg-accent" : "transparent",
                      )}
                      onClick={() => setIsSheetOpen(false)}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.title}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="flex items-center gap-2 font-bold">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                  />
                </svg>
              </div>
              <span className="hidden sm:inline-block">HES</span>
            </Link>
          </div>

          <div className="hidden md:flex md:flex-1">
            <Tabs defaultValue={pathname} className="w-full">
              <TabsList className="bg-transparent h-14 justify-start">
                {navItems.map((item) => (
                  <TabsTrigger
                    key={item.href}
                    value={item.href}
                    className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none h-14 rounded-none px-4"
                    asChild
                  >
                    <Link href={item.href} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span className="hidden lg:inline-block">{item.title}</span>
                    </Link>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="relative inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-accent hover:text-accent-foreground focus:outline-none">
                <Bell className="h-5 w-5" />
                {notificationCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                    {notificationCount}
                  </span>
                )}
                <span className="sr-only">Notifications</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[300px]">
              <div className="flex items-center justify-between px-4 py-2">
                <span className="font-medium">Notifications</span>
                <button onClick={() => setNotificationCount(0)} className="text-xs text-primary hover:underline">
                  Mark all as read
                </button>
              </div>
              <DropdownMenuSeparator />
              <div className="max-h-[300px] overflow-y-auto">
                <div className="px-4 py-2 hover:bg-accent">
                  <div className="flex items-start gap-2">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <Terminal className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Remote command completed</p>
                      <p className="text-xs text-muted-foreground">Meter ID: 12345 - Read command successful</p>
                      <p className="text-xs text-muted-foreground">10 minutes ago</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-2 hover:bg-accent">
                  <div className="flex items-start gap-2">
                    <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
                      <HardDrive className="h-4 w-4 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Meter alert</p>
                      <p className="text-xs text-muted-foreground">Meter ID: 23456 - Battery low</p>
                      <p className="text-xs text-muted-foreground">1 hour ago</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-2 hover:bg-accent">
                  <div className="flex items-start gap-2">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                      <ClipboardList className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Work order assigned</p>
                      <p className="text-xs text-muted-foreground">WO #789 - Meter replacement</p>
                      <p className="text-xs text-muted-foreground">3 hours ago</p>
                    </div>
                  </div>
                </div>
              </div>
              <DropdownMenuSeparator />
              <div className="px-4 py-2 text-center">
                <Link href="/notifications" className="text-xs text-primary hover:underline">
                  View all notifications
                </Link>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center justify-center gap-1 rounded-md p-2 text-foreground hover:bg-accent hover:text-accent-foreground focus:outline-none">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xs font-medium text-primary">AD</span>
                </div>
                <ChevronDown className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <div className="flex items-center gap-2 p-2">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-medium text-primary">AD</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Admin User</p>
                  <p className="text-xs text-muted-foreground">admin@hes-system.com</p>
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile">
                  <Users className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/account-settings">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/language-settings">
                  <Globe className="mr-2 h-4 w-4" />
                  <span>Language</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/notifications">
                  <Bell className="mr-2 h-4 w-4" />
                  <span>Notifications</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/help-support">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  <span>Help & Support</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/privacy-security">
                  <Shield className="mr-2 h-4 w-4" />
                  <span>Privacy & Security</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/login">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

