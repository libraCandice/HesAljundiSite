import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

interface BreadcrumbProps {
  items: {
    title: string
    href: string
  }[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
      <Link href="/dashboard" className="flex items-center hover:text-foreground">
        <Home className="mr-1 h-4 w-4" />
        <span className="sr-only sm:not-sr-only sm:inline-block">Home</span>
      </Link>
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          <ChevronRight className="h-4 w-4" />
          {index === items.length - 1 ? (
            <span className="ml-1 font-medium text-foreground">{item.title}</span>
          ) : (
            <Link href={item.href} className="ml-1 hover:text-foreground">
              {item.title}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}

