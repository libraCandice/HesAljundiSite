import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { MapView } from "@/components/dashboard/map-view"

// Mock the leaflet import
jest.mock("leaflet", () => {
  return {
    __esModule: true,
    default: {
      map: jest.fn().mockReturnValue({
        setView: jest.fn(),
        remove: jest.fn(),
        invalidateSize: jest.fn(),
      }),
      tileLayer: jest.fn().mockReturnValue({
        addTo: jest.fn(),
      }),
      circleMarker: jest.fn().mockReturnValue({
        addTo: jest.fn().mockReturnThis(),
        bindPopup: jest.fn().mockReturnThis(),
        on: jest.fn(),
        remove: jest.fn(),
      }),
    },
  }
})

// Mock CSS imports
jest.mock("leaflet/dist/leaflet.css", () => ({}))

describe("MapView Component", () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks()

    // Mock fetch response
    global.fetch = jest.fn(() =>
      Promise.resolve({
        text: () =>
          Promise.resolve("region,city,district,latitude,longitude\nRiyadh,Riyadh City,Al Olaya,24.7136,46.6753"),
      }),
    )
  })

  it("renders the map container", async () => {
    render(<MapView />)

    // Check if the map container is rendered
    const mapContainer = screen.getByText(/loading map/i)
    expect(mapContainer).toBeInTheDocument()

    // Wait for loading to complete
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled()
    })
  })

  it("shows region filter dropdown when clicked", async () => {
    render(<MapView />)

    // Wait for data to load
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled()
    })

    // Click the region filter button
    const regionButton = screen.getByText("Region")
    fireEvent.click(regionButton)

    // Check if the dropdown appears
    await waitFor(() => {
      expect(screen.getByText("All Regions")).toBeInTheDocument()
    })
  })

  it("filters by meter ID when search is used", async () => {
    render(<MapView />)

    // Wait for data to load
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled()
    })

    // Enter a meter ID in the search box
    const searchInput = screen.getByPlaceholderText("Search Water Meter ID")
    fireEvent.change(searchInput, { target: { value: "M-5432" } })

    // Check if the search value is updated
    expect(searchInput).toHaveValue("M-5432")
  })

  it("toggles status filters when clicked", async () => {
    render(<MapView />)

    // Wait for data to load
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled()
    })

    // Click the status filter button
    const statusButton = screen.getByText("Status")
    fireEvent.click(statusButton)

    // Check if the filter dropdown appears
    await waitFor(() => {
      expect(screen.getByText("Filter by Status")).toBeInTheDocument()
    })

    // Toggle the Active filter
    const activeCheckbox = screen.getByLabelText("Active")
    fireEvent.click(activeCheckbox)

    // Click Apply button
    const applyButton = screen.getByText("Apply")
    fireEvent.click(applyButton)
  })

  it("toggles fullscreen mode when fullscreen button is clicked", async () => {
    render(<MapView />)

    // Wait for data to load
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled()
    })

    // Find and click the fullscreen button
    const fullscreenButton = screen.getByText("Fullscreen")
    fireEvent.click(fullscreenButton)

    // Check if requestFullscreen was called
    expect(Element.prototype.requestFullscreen).toHaveBeenCalled()
  })
})

