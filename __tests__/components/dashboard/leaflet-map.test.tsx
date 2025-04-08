import { render, screen, waitFor } from "@testing-library/react"
import { LeafletMap } from "@/components/dashboard/leaflet-map"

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
      marker: jest.fn().mockReturnValue({
        addTo: jest.fn().mockReturnThis(),
        bindPopup: jest.fn().mockReturnThis(),
      }),
    },
  }
})

// Mock CSS imports
jest.mock("leaflet/dist/leaflet.css", () => ({}))

describe("LeafletMap Component", () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks()
  })

  it("renders the map container", () => {
    render(<LeafletMap markers={[]} center={[24.7136, 46.6753]} zoom={10} />)

    // Check if the map container is rendered
    const mapContainer = screen.getByTestId("leaflet-map")
    expect(mapContainer).toBeInTheDocument()
  })

  it("initializes the map with correct center and zoom", async () => {
    const center = [24.7136, 46.6753]
    const zoom = 10

    render(<LeafletMap markers={[]} center={center} zoom={zoom} />)

    // Wait for the map to initialize
    await waitFor(() => {
      const L = require("leaflet").default
      expect(L.map).toHaveBeenCalled()
      expect(L.map().setView).toHaveBeenCalledWith(center, zoom)
    })
  })

  it("adds markers to the map", async () => {
    const markers = [
      { position: [24.7136, 46.6753], popup: "Marker 1" },
      { position: [24.8136, 46.7753], popup: "Marker 2" },
    ]

    render(<LeafletMap markers={markers} center={[24.7136, 46.6753]} zoom={10} />)

    // Wait for the markers to be added
    await waitFor(() => {
      const L = require("leaflet").default
      expect(L.marker).toHaveBeenCalledTimes(2)
      expect(L.marker().bindPopup).toHaveBeenCalledWith("Marker 1")
      expect(L.marker().bindPopup).toHaveBeenCalledWith("Marker 2")
    })
  })

  it("cleans up the map on unmount", async () => {
    const { unmount } = render(<LeafletMap markers={[]} center={[24.7136, 46.6753]} zoom={10} />)

    // Wait for the map to initialize
    await waitFor(() => {
      const L = require("leaflet").default
      expect(L.map).toHaveBeenCalled()
    })

    // Unmount the component
    unmount()

    // Check if the map was removed
    await waitFor(() => {
      const L = require("leaflet").default
      expect(L.map().remove).toHaveBeenCalled()
    })
  })
})

