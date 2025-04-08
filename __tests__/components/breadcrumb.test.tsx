import { render, screen } from "@testing-library/react"
import { Breadcrumb } from "@/components/breadcrumb"

describe("Breadcrumb Component", () => {
  it("renders a single breadcrumb item", () => {
    const items = [{ title: "Dashboard", href: "/dashboard" }]
    render(<Breadcrumb items={items} />)

    expect(screen.getByText("Dashboard")).toBeInTheDocument()
    expect(screen.getByText("Dashboard").closest("a")).toHaveAttribute("href", "/dashboard")
  })

  it("renders multiple breadcrumb items with separators", () => {
    const items = [
      { title: "Dashboard", href: "/dashboard" },
      { title: "Meter Management", href: "/meter-management" },
      { title: "Meter Details", href: "/meter-management/details" },
    ]

    render(<Breadcrumb items={items} />)

    expect(screen.getByText("Dashboard")).toBeInTheDocument()
    expect(screen.getByText("Meter Management")).toBeInTheDocument()
    expect(screen.getByText("Meter Details")).toBeInTheDocument()

    // Check for separators (usually rendered as / or >)
    const separators = screen.getAllByText(/\//)
    expect(separators).toHaveLength(2)
  })

  it("renders the last item without a link", () => {
    const items = [
      { title: "Dashboard", href: "/dashboard" },
      { title: "Meter Details", href: "" },
    ]

    render(<Breadcrumb items={items} />)

    expect(screen.getByText("Dashboard").closest("a")).toHaveAttribute("href", "/dashboard")
    expect(screen.getByText("Meter Details").closest("span")).not.toHaveAttribute("href")
  })
})

