// Add Jest setup code
import "@testing-library/jest-dom"

// Mock next/router
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
  }),
  useSearchParams: () => ({
    get: jest.fn(),
  }),
  usePathname: () => "",
}))

// Mock leaflet
jest.mock("leaflet", () => {
  const originalModule = jest.requireActual("leaflet")

  return {
    ...originalModule,
    map: jest.fn().mockImplementation(() => ({
      setView: jest.fn(),
      remove: jest.fn(),
      invalidateSize: jest.fn(),
    })),
    tileLayer: jest.fn().mockImplementation(() => ({
      addTo: jest.fn(),
    })),
    circleMarker: jest.fn().mockImplementation(() => ({
      addTo: jest.fn().mockReturnThis(),
      bindPopup: jest.fn().mockReturnThis(),
      on: jest.fn(),
      remove: jest.fn(),
    })),
  }
})

// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    text: () => Promise.resolve("region,city,district,latitude,longitude\nRiyadh,Riyadh City,Al Olaya,24.7136,46.6753"),
  }),
)

// Mock window methods
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})

// Mock requestFullscreen and exitFullscreen
Element.prototype.requestFullscreen = jest.fn()
Document.prototype.exitFullscreen = jest.fn()
Object.defineProperty(document, "fullscreenElement", {
  writable: true,
  value: null,
})

