import { render, screen } from "@testing-library/react"
import { KPICard } from "@/components/dashboard/kpi-card"

describe("KPICard Component", () => {
  it("renders title and value correctly", () => {
    render(
      <KPICard
        title="Total Meters"
        value="1,234"
        description="Active meters in the system"
        icon={<div data-testid="test-icon" />}
      />,
    )

    expect(screen.getByText("Total Meters")).toBeInTheDocument()
    expect(screen.getByText("1,234")).toBeInTheDocument()
    expect(screen.getByText("Active meters in the system")).toBeInTheDocument()
    expect(screen.getByTestId("test-icon")).toBeInTheDocument()
  })

  it("renders with trend indicator when provided", () => {
    render(
      <KPICard
        title="Total Meters"
        value="1,234"
        description="Active meters in the system"
        trend="up"
        trendValue="+5.2%"
        icon={<div data-testid="test-icon" />}
      />,
    )

    expect(screen.getByText("Total Meters")).toBeInTheDocument()
    expect(screen.getByText("1,234")).toBeInTheDocument()
    expect(screen.getByText("+5.2%")).toBeInTheDocument()
  })

  it("applies custom color classes when provided", () => {
    render(
      <KPICard
        title="Total Meters"
        value="1,234"
        description="Active meters in the system"
        valueClassName="text-green-600"
        icon={<div data-testid="test-icon" />}
      />,
    )

    const valueElement = screen.getByText("1,234")
    expect(valueElement).toHaveClass("text-green-600")
  })
})

