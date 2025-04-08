import { render, screen, fireEvent } from "@testing-library/react"
import { Sidebar } from "@/components/sidebar"

describe("Sidebar Component", () => {
  it("renders all navigation links", () => {
    render(<Sidebar />)

    // Check if main navigation links are present
    expect(screen.getByText("Dashboard")).toBeInTheDocument()
    expect(screen.getByText("Meter Management")).toBeInTheDocument()
    expect(screen.getByText("Valve Management")).toBeInTheDocument()
    expect(screen.getByText("Remote Commands")).toBeInTheDocument()
    expect(screen.getByText("Network Management")).toBeInTheDocument()
    expect(screen.getByText("Work Order Management")).toBeInTheDocument()
    expect(screen.getByText("Data Management")).toBeInTheDocument()
    expect(screen.getByText("Alerts")).toBeInTheDocument()
    expect(screen.getByText("Reporting and Analysis")).toBeInTheDocument()
    expect(screen.getByText("User Management")).toBeInTheDocument()
    expect(screen.getByText("System Administration")).toBeInTheDocument()
  })

  it("applies active class to current route", () => {
    // Mock usePathname to return a specific path
    jest.mock("next/navigation", () => ({
      ...jest.requireActual("next/navigation"),
      usePathname: () => "/meter-management",
    }))

    render(<Sidebar />)

    // Check if the Meter Management link has the active class
    const meterManagementLink = screen.getByText("Meter Management").closest("a")
    expect(meterManagementLink).toHaveClass("bg-primary/10")
  })

  it("collapses and expands sections", () => {
    render(<Sidebar />)

    // Find and click the Management section header
    const managementHeader = screen.getByText("Management")
    fireEvent.click(managementHeader)

    // Check if the section is collapsed
    const meterManagementLink = screen.queryByText("Meter Management")
    expect(meterManagementLink).not.toBeVisible()

    // Click again to expand
    fireEvent.click(managementHeader)

    // Check if the section is expanded
    expect(screen.getByText("Meter Management")).toBeVisible()
  })
})

