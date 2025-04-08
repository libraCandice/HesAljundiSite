import { render, screen } from "@testing-library/react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"

describe("Card Components", () => {
  it("renders Card with children", () => {
    render(<Card>Card Content</Card>)
    expect(screen.getByText("Card Content")).toBeInTheDocument()
  })

  it("renders CardHeader with children", () => {
    render(<CardHeader>Header Content</CardHeader>)
    expect(screen.getByText("Header Content")).toBeInTheDocument()
  })

  it("renders CardTitle with children", () => {
    render(<CardTitle>Card Title</CardTitle>)
    expect(screen.getByText("Card Title")).toBeInTheDocument()
  })

  it("renders CardDescription with children", () => {
    render(<CardDescription>Card Description</CardDescription>)
    expect(screen.getByText("Card Description")).toBeInTheDocument()
  })

  it("renders CardContent with children", () => {
    render(<CardContent>Content Area</CardContent>)
    expect(screen.getByText("Content Area")).toBeInTheDocument()
  })

  it("renders CardFooter with children", () => {
    render(<CardFooter>Footer Content</CardFooter>)
    expect(screen.getByText("Footer Content")).toBeInTheDocument()
  })

  it("renders a complete card with all components", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Complete Card</CardTitle>
          <CardDescription>This is a complete card example</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Main content goes here</p>
        </CardContent>
        <CardFooter>
          <p>Footer content</p>
        </CardFooter>
      </Card>,
    )

    expect(screen.getByText("Complete Card")).toBeInTheDocument()
    expect(screen.getByText("This is a complete card example")).toBeInTheDocument()
    expect(screen.getByText("Main content goes here")).toBeInTheDocument()
    expect(screen.getByText("Footer content")).toBeInTheDocument()
  })

  it("applies custom className to Card", () => {
    render(<Card className="custom-class">Card Content</Card>)
    const card = screen.getByText("Card Content").closest("div")
    expect(card).toHaveClass("custom-class")
  })

  it("forwards additional props to Card", () => {
    render(<Card data-testid="test-card">Card Content</Card>)
    expect(screen.getByTestId("test-card")).toBeInTheDocument()
  })
})

