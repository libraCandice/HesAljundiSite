import React from "react"
import { render, screen, fireEvent } from "@testing-library/react"
import { MainNav } from "@/components/main-nav"

describe("MainNav Component", () => {
  it("renders the logo and navigation items", () => {
    render(<MainNav />)

    // Check for logo
    expect(screen.getByAltText("HES Water Management")).toBeInTheDocument()

    // Check for navigation items
    expect(screen.getByText("Dashboard")).toBeInTheDocument()
    expect(screen.getByLabelText("Notifications")).toBeInTheDocument()
    expect(screen.getByLabelText("Settings")).toBeInTheDocument()
  })

  it("opens the user menu when clicked", () => {
    render(<MainNav />)

    // Find and click the user menu button
    const userMenuButton = screen.getByLabelText("User menu")
    fireEvent.click(userMenuButton)

    // Check if the menu items are displayed
    expect(screen.getByText("Profile")).toBeInTheDocument()
    expect(screen.getByText("Settings")).toBeInTheDocument()
    expect(screen.getByText("Logout")).toBeInTheDocument()
  })

  it("toggles the theme when theme button is clicked", () => {
    render(<MainNav />)

    // Find and click the theme toggle button
    const themeToggleButton = screen.getByLabelText("Toggle theme")
    fireEvent.click(themeToggleButton)

    // Check if the theme was toggled (this would depend on your implementation)
    // For example, if clicking the button adds a 'dark' class to the body:
    // expect(document.body).toHaveClass('dark')
  })

  it("toggles the sidebar when menu button is clicked", () => {
    const mockSetSidebarOpen = jest.fn()

    // Mock the useState hook to capture the setSidebarOpen function
    jest.spyOn(React, "useState").mockImplementation((initialState) => [false, mockSetSidebarOpen])

    render(<MainNav />)

    // Find and click the menu button
    const menuButton = screen.getByLabelText("Toggle sidebar")
    fireEvent.click(menuButton)

    // Check if setSidebarOpen was called with the opposite value
    expect(mockSetSidebarOpen).toHaveBeenCalledWith(true)
  })
})

