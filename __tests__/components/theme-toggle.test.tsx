import { render, screen, fireEvent } from "@testing-library/react"
import { ThemeToggle } from "@/components/theme-toggle"

// Mock the useTheme hook
jest.mock("@/components/theme-provider", () => ({
  useTheme: () => ({
    theme: "light",
    setTheme: jest.fn(),
  }),
}))

describe("ThemeToggle Component", () => {
  it("renders the theme toggle button", () => {
    render(<ThemeToggle />)

    // Check if the button is rendered
    const button = screen.getByRole("button")
    expect(button).toBeInTheDocument()
  })

  it("shows the sun icon when in light mode", () => {
    // Mock the useTheme hook to return light theme
    jest.spyOn(require("@/components/theme-provider"), "useTheme").mockImplementation(() => ({
      theme: "light",
      setTheme: jest.fn(),
    }))

    render(<ThemeToggle />)

    // Check if the sun icon is displayed
    const sunIcon = screen.getByLabelText("Light mode")
    expect(sunIcon).toBeInTheDocument()
  })

  it("shows the moon icon when in dark mode", () => {
    // Mock the useTheme hook to return dark theme
    jest.spyOn(require("@/components/theme-provider"), "useTheme").mockImplementation(() => ({
      theme: "dark",
      setTheme: jest.fn(),
    }))

    render(<ThemeToggle />)

    // Check if the moon icon is displayed
    const moonIcon = screen.getByLabelText("Dark mode")
    expect(moonIcon).toBeInTheDocument()
  })

  it("toggles the theme when clicked", () => {
    // Create a mock setTheme function
    const mockSetTheme = jest.fn()

    // Mock the useTheme hook with the mock function
    jest.spyOn(require("@/components/theme-provider"), "useTheme").mockImplementation(() => ({
      theme: "light",
      setTheme: mockSetTheme,
    }))

    render(<ThemeToggle />)

    // Find and click the toggle button
    const toggleButton = screen.getByRole("button")
    fireEvent.click(toggleButton)

    // Check if setTheme was called with 'dark'
    expect(mockSetTheme).toHaveBeenCalledWith("dark")
  })
})

