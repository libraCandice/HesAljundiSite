"use client"

import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface KPICardProps {
  title: string
  value: string
  unit?: string
  description?: string
  icon: LucideIcon
  change?: number
  changeColor?: string
  className?: string
  viewMoreUrl?: string // Add this new prop
}

export function KPICard({
  title,
  value,
  unit,
  description,
  icon: Icon,
  change,
  changeColor,
  className,
  viewMoreUrl,
}: KPICardProps) {
  // Determine if change is positive, negative, or neutral
  const trend = change ? (change > 0 ? "up" : change < 0 ? "down" : "neutral") : undefined
  const changeText = change ? `${Math.abs(change).toFixed(1)}%` : undefined

  // Determine color class based on trend or custom color
  const getChangeColorClass = () => {
    if (changeColor) return changeColor
    if (!trend) return ""

    return cn(
      "flex items-center rounded-md px-2 py-1 text-xs font-medium",
      trend === "up" && "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
      trend === "down" && "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
      trend === "neutral" && "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground",
    )
  }

  return (
    <Card className={cn("overflow-hidden shadow-sm", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-x-4 pb-2">
        <div className="flex items-center space-x-2">
          <div className="rounded-md bg-primary/10 p-2 text-primary">
            <Icon className="h-4 w-4" />
          </div>
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
        </div>
        {change !== undefined && (
          <div className={getChangeColorClass()}>
            {trend === "up" && <ArrowUpIcon className="mr-1 h-3 w-3" />}
            {trend === "down" && <ArrowDownIcon className="mr-1 h-3 w-3" />}
            {changeText}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {value}
          {unit && <span className="ml-1 text-sm font-normal text-muted-foreground">{unit}</span>}
        </div>
        {description && <CardDescription className="mt-1 text-xs">{description}</CardDescription>}

        {/* Add View More button if URL is provided */}
        {viewMoreUrl && (
          <div className="mt-3">
            <Button
              variant="ghost"
              size="sm"
              className="h-6 p-0 text-xs text-primary hover:bg-transparent hover:text-primary/80 hover:underline"
              onClick={() => (window.location.href = viewMoreUrl)}
            >
              View More
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ml-1 h-3 w-3"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

