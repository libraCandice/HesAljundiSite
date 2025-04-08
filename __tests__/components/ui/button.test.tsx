import { render, screen } from "@testing-library/react"
import { Button } from "@/components/ui/button"

describe("Button Component", () => {
  it("renders children correctly", () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText("Click me")).toBeInTheDocument()
  })

  it("applies default variant class", () => {
    render(<Button>Default Button</Button>)
    const button = screen.getByText("Default Button")
    expect(button).toHaveClass("bg-primary")
  })

  it("applies secondary variant class when specified", () => {
    render(<Button variant="secondary">Secondary Button</Button>)
    const button = screen.getByText("Secondary Button")
    expect(button).toHaveClass("bg-secondary")
  })

  it("applies outline variant class when specified", () => {
    render(<Button variant="outline">Outline Button</Button>)
    const button = screen.getByText("Outline Button")
    expect(button).toHaveClass("border")
  })

  it("applies ghost variant class when specified", () => {
    render(<Button variant="ghost">Ghost Button</Button>)
    const button = screen.getByText("Ghost Button")
    expect(button).toHaveClass("hover:bg-accent")
  })

  it("applies destructive variant class when specified", () => {
    render(<Button variant="destructive">Destructive Button</Button>)
    const button = screen.getByText("Destructive Button")
    expect(button).toHaveClass("bg-destructive")
  })

  it("applies size classes correctly", () => {
    render(<Button size="sm">Small Button</Button>)
    const button = screen.getByText("Small Button")
    expect(button).toHaveClass("h-9")

    render(<Button size="lg">Large Button</Button>)
    const largeButton = screen.getByText("Large Button")
    expect(largeButton).toHaveClass("h-11")
  })

  it("applies disabled state correctly", () => {
    render(<Button disabled>Disabled Button</Button>)
    const button = screen.getByText("Disabled Button")
    expect(button).toBeDisabled()
    expect(button).toHaveClass("opacity-50")
  })

  it("renders as a different element when asChild is true", () => {
    render(
      <Button asChild>
        <a href="/test">Link Button</a>
      </Button>,
    )

    const link = screen.getByText("Link Button")
    expect(link.tagName).toBe("A")
    expect(link).toHaveAttribute("href", "/test")
    expect(link).toHaveClass("inline-flex")
  })
})

