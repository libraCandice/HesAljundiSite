"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2, Maximize2, Minimize2, Check, Filter } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

// Define types for our data
interface GeoLocation {
  region: string
  city: string
  district: string
  latitude: number
  longitude: number
}

// Define meter status types
type MeterStatus = "Active" | "Inactive" | "Maintenance" | "Alert" | "New" | "Replacement"

// Define meter type
interface Meter {
  id: string
  lat: number
  lng: number
  region: string
  city: string
  district: string
  status: MeterStatus
  type: string
  lastReading: number
  installDate: string
  alertType?: string
  maintenanceType?: string
  serialNumber: string
  model: string
  batteryLevel: number
}

// Actual meter IDs from the application
const actualMeterIds = [
  "M-5432",
  "M-2341",
  "M-7890",
  "M-3456",
  "M-9012",
  "M-6789",
  "M-2345",
  "M-8901",
  "M-4567",
  "M-0123",
  "M-1234",
  "M-5678",
  "M-9876",
  "M-5555",
  "M-7777",
]

// Add fullscreen state and functionality
export function MapView() {
  // State for geo data
  const [locations, setLocations] = useState<GeoLocation[]>([])
  const [regions, setRegions] = useState<string[]>([])
  const [cities, setCities] = useState<Record<string, string[]>>({})
  const [districts, setDistricts] = useState<Record<string, string[]>>({})
  const [coordinates, setCoordinates] = useState<Record<string, [number, number]>>({})

  // State for filters
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedCity, setSelectedCity] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)

  // Add a new state variable for meter ID search after the other state variables
  const [meterIdSearch, setMeterIdSearch] = useState<string>("")
  const [satelliteView, setSatelliteView] = useState<boolean>(false)

  // Add status filter states
  const [statusFilters, setStatusFilters] = useState<{
    Active: boolean
    Inactive: boolean
    Maintenance: boolean
    Alert: boolean
    New: boolean
    Replacement: boolean
  }>({
    Active: true,
    Inactive: true,
    Maintenance: true,
    Alert: true,
    New: true,
    Replacement: true,
  })

  // State for filter popover
  const [filterOpen, setFilterOpen] = useState(false)

  // State for popover open status
  const [regionOpen, setRegionOpen] = useState(false)
  const [cityOpen, setCityOpen] = useState(false)
  const [districtOpen, setDistrictOpen] = useState(false)

  // UI state
  const [loading, setLoading] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [dataLoading, setDataLoading] = useState(true)

  // Refs for map
  const mapRef = useRef<HTMLDivElement>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const leafletMapRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])

  // Add a state variable to track the selected meter ID:
  const [selectedMeterId, setSelectedMeterId] = useState<string | null>(null)

  // State for generated meters
  const [generatedMeters, setGeneratedMeters] = useState<Meter[]>([])

  // Fetch data from CSV file
  useEffect(() => {
    const fetchData = async () => {
      setDataLoading(true)
      try {
        // Fetch the CSV data from the provided URL
        const response = await fetch(
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/GeoAdministrativeUnits%20new-b5ZfOxJgIyHfFsMO1BK8Luxx8UUjM0.csv",
        )
        const csvText = await response.text()

        // Parse CSV data
        const lines = csvText.split("\n")
        const headers = lines[0].split(",")

        const regionIndex = headers.findIndex((h) => h.trim().toLowerCase() === "region")
        const cityIndex = headers.findIndex((h) => h.trim().toLowerCase() === "city")
        const districtIndex = headers.findIndex((h) => h.trim().toLowerCase() === "district")
        const latIndex = headers.findIndex((h) => h.trim().toLowerCase() === "latitude")
        const lngIndex = headers.findIndex((h) => h.trim().toLowerCase() === "longitude")

        // Validate that we found all required columns
        if (regionIndex === -1 || cityIndex === -1 || districtIndex === -1 || latIndex === -1 || lngIndex === -1) {
          console.error("CSV format is not as expected")
          setDataLoading(false)
          return
        }

        const parsedLocations: GeoLocation[] = []
        const uniqueRegions = new Set<string>()
        const citiesByRegion: Record<string, Set<string>> = {}
        const districtsByCity: Record<string, Set<string>> = {}
        const locationCoordinates: Record<string, [number, number]> = {}

        // Skip header and process each line
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim()
          if (!line) continue

          const values = line.split(",")
          const region = values[regionIndex]?.trim()
          const city = values[cityIndex]?.trim()
          const district = values[districtIndex]?.trim()
          const lat = Number.parseFloat(values[latIndex])
          const lng = Number.parseFloat(values[lngIndex])

          if (region && !isNaN(lat) && !isNaN(lng)) {
            // Add to locations array
            parsedLocations.push({
              region,
              city,
              district,
              latitude: lat,
              longitude: lng,
            })

            // Add to unique regions
            uniqueRegions.add(region)

            // Add region coordinates
            const regionKey = `region:${region}`
            if (!locationCoordinates[regionKey]) {
              locationCoordinates[regionKey] = [lat, lng]
            }

            // Process city if available
            if (city) {
              // Initialize set for this region if not exists
              if (!citiesByRegion[region]) {
                citiesByRegion[region] = new Set<string>()
              }
              citiesByRegion[region].add(city)

              // Add city coordinates
              const cityKey = `city:${region}:${city}`
              if (!locationCoordinates[cityKey]) {
                locationCoordinates[cityKey] = [lat, lng]
              }

              // Process district if available
              if (district) {
                const cityFullKey = `${region}:${city}`
                if (!districtsByCity[cityFullKey]) {
                  districtsByCity[cityFullKey] = new Set<string>()
                }
                districtsByCity[cityFullKey].add(district)

                // Add district coordinates
                const districtKey = `district:${region}:${city}:${district}`
                locationCoordinates[districtKey] = [lat, lng]
              }
            }
          }
        }

        // Convert sets to arrays for state
        const regionsArray = Array.from(uniqueRegions).sort()
        const citiesRecord: Record<string, string[]> = {}
        Object.entries(citiesByRegion).forEach(([region, citiesSet]) => {
          citiesRecord[region] = Array.from(citiesSet).sort()
        })

        const districtsRecord: Record<string, string[]> = {}
        Object.entries(districtsByCity).forEach(([cityKey, districtsSet]) => {
          districtsRecord[cityKey] = Array.from(districtsSet).sort()
        })

        // Update state with parsed data
        setLocations(parsedLocations)
        setRegions(regionsArray)
        setCities(citiesRecord)
        setDistricts(districtsRecord)
        setCoordinates(locationCoordinates)

        // Generate meters for all locations
        const allMeters = generateMetersForLocations(parsedLocations)
        setGeneratedMeters(allMeters)

        setDataLoading(false)
      } catch (error) {
        console.error("Error fetching data:", error)
        setDataLoading(false)
      }
    }

    fetchData()
  }, [])

  // Generate meters for locations
  const generateMetersForLocations = (locations: GeoLocation[]): Meter[] => {
    // Limit the number of locations to avoid too many meters
    const limitedLocations = locations.slice(0, 30)

    // Calculate how many meters per location
    const metersPerLocation = Math.max(1, Math.floor(actualMeterIds.length / limitedLocations.length))

    // Generate meters for each location
    return limitedLocations.flatMap((location, locationIndex) => {
      const startIdx = locationIndex * metersPerLocation
      const endIdx = Math.min(startIdx + metersPerLocation, actualMeterIds.length)

      if (startIdx >= actualMeterIds.length) return []

      const locationMeters: Meter[] = []

      for (let i = startIdx; i < endIdx; i++) {
        const meterId = actualMeterIds[i]

        // Add small random offset to spread meters around the location
        const latOffset = (Math.random() - 0.5) * 0.01
        const lngOffset = (Math.random() - 0.5) * 0.01

        // Generate installation date
        const installDate = new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000))
        const installDateStr = installDate.toISOString().split("T")[0]

        // Check if meter is new (less than 7 days old)
        const isNew = Date.now() - installDate.getTime() < 7 * 24 * 60 * 60 * 1000

        // Generate random status with more variety
        const statusRandom = Math.random()
        let status: MeterStatus
        let alertType: string | undefined
        let maintenanceType: string | undefined

        if (isNew) {
          status = "New"
        } else if (statusRandom > 0.85) {
          status = "Alert"
          // Random alert types
          const alertTypes = [
            "Leakage Detected",
            "Tampering",
            "Unusual Flow",
            "Communication Error",
            "Battery Critical",
          ]
          alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)]
        } else if (statusRandom > 0.7) {
          status = "Maintenance"
          // Random maintenance types
          const maintenanceTypes = ["Scheduled", "Battery Replacement", "Calibration", "Repair", "Inspection"]
          maintenanceType = maintenanceTypes[Math.floor(Math.random() * maintenanceTypes.length)]
        } else if (statusRandom > 0.6) {
          status = "Replacement"
        } else if (statusRandom > 0.45) {
          status = "Inactive"
        } else {
          status = "Active"
        }

        const type = Math.random() > 0.7 ? "Commercial" : "Residential"
        const models = ["AquaFlow X1", "AquaFlow X2", "HydroMeter Pro", "WaterSense 3000"]
        const model = models[Math.floor(Math.random() * models.length)]
        const serialNumber = `SN-${Math.floor(10000 + Math.random() * 90000)}`
        const batteryLevel = Math.floor(Math.random() * 100)

        locationMeters.push({
          id: meterId,
          lat: location.latitude + latOffset,
          lng: location.longitude + lngOffset,
          region: location.region,
          city: location.city,
          district: location.district,
          status,
          type,
          lastReading: Math.floor(Math.random() * 1000),
          installDate: installDateStr,
          alertType,
          maintenanceType,
          serialNumber,
          model,
          batteryLevel,
        })
      }

      return locationMeters
    })
  }

  // Get color for meter status
  const getMeterStatusColor = (status: MeterStatus): string => {
    switch (status) {
      case "Active":
        return "#00a8e8" // Blue
      case "Inactive":
        return "#ff4757" // Red
      case "Maintenance":
        return "#ffa502" // Orange/Yellow
      case "Alert":
        return "#7b19ff" // Purple
      case "New":
        return "#2ed573" // Green
      case "Replacement":
        return "#9c88ff" // Light Purple
      default:
        return "#00a8e8" // Default blue
    }
  }

  // Toggle fullscreen function
  const toggleFullscreen = () => {
    if (!mapContainerRef.current) return

    if (!isFullscreen) {
      if (mapContainerRef.current.requestFullscreen) {
        mapContainerRef.current.requestFullscreen()
      }
      // Add a class to the document body when entering fullscreen
      document.body.classList.add("map-fullscreen-active")
      // Set a high z-index for the map container but lower than popovers
      if (mapContainerRef.current) {
        mapContainerRef.current.style.zIndex = "8000"
      }

      // Force all popovers to have higher z-index and be fixed position
      const popoverElements = document.querySelectorAll("[data-radix-popper-content-wrapper]")
      popoverElements.forEach((el: any) => {
        el.style.zIndex = "10001"
        el.style.position = "fixed" // Change to fixed position
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
      // Remove the class from the document body when exiting fullscreen
      document.body.classList.remove("map-fullscreen-active")
      // Reset the z-index
      if (mapContainerRef.current) {
        mapContainerRef.current.style.zIndex = ""
      }

      // Reset popovers
      const popoverElements = document.querySelectorAll("[data-radix-popper-content-wrapper]")
      popoverElements.forEach((el: any) => {
        el.style.zIndex = ""
        el.style.position = "" // Reset position
      })
    }

    setIsFullscreen(!isFullscreen)

    // Resize map after fullscreen toggle
    setTimeout(() => {
      if (leafletMapRef.current) {
        leafletMapRef.current.invalidateSize()
      }
    }, 200)
  }

  // Listen for fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isInFullscreen = !!document.fullscreenElement
      setIsFullscreen(isInFullscreen)

      // Add or remove the class based on fullscreen state
      if (isInFullscreen) {
        document.body.classList.add("map-fullscreen-active")
        if (mapContainerRef.current) {
          mapContainerRef.current.style.zIndex = "9000"
        }

        // Force all popovers to have higher z-index and be fixed position
        const popoverElements = document.querySelectorAll("[data-radix-popper-content-wrapper]")
        popoverElements.forEach((el: any) => {
          el.style.zIndex = "10001"
          el.style.position = "fixed" // Change to fixed position
        })
      } else {
        document.body.classList.remove("map-fullscreen-active")
        if (mapContainerRef.current) {
          mapContainerRef.current.style.zIndex = ""
        }

        // Reset popovers
        const popoverElements = document.querySelectorAll("[data-radix-popper-content-wrapper]")
        popoverElements.forEach((el: any) => {
          el.style.zIndex = ""
          el.style.position = "" // Reset position
        })
      }

      // Resize map after fullscreen change
      if (leafletMapRef.current) {
        leafletMapRef.current.invalidateSize()
      }
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
    }
  }, [])

  // Add this after the useEffect for fullscreen change events
  useEffect(() => {
    // Add a CSS class to the document when in fullscreen mode
    if (typeof document !== "undefined") {
      if (isFullscreen) {
        document.documentElement.classList.add("map-fullscreen-active")
        // Add this line to ensure the map container has a high z-index but lower than popovers
        if (mapContainerRef.current) {
          mapContainerRef.current.style.zIndex = "9000"
        }
      } else {
        document.documentElement.classList.remove("map-fullscreen-active")
        // Reset z-index when exiting fullscreen
        if (mapContainerRef.current) {
          mapContainerRef.current.style.zIndex = ""
        }
      }
    }

    return () => {
      if (typeof document !== "undefined") {
        document.documentElement.classList.remove("map-fullscreen-active")
        if (mapContainerRef.current) {
          mapContainerRef.current.style.zIndex = ""
        }
      }
    }
  }, [isFullscreen])

  // Handle meter ID search
  const handleMeterIdSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMeterIdSearch(e.target.value)
  }

  // Handle status filter changes
  const handleStatusFilterChange = (status: keyof typeof statusFilters) => {
    setStatusFilters((prev) => {
      const newState = {
        ...prev,
        [status]: !prev[status],
      }
      return newState
    })
  }

  // Get coordinates for current selection
  const getSelectedCoordinates = (): [number, number] | null => {
    if (selectedDistrict && selectedCity && selectedRegion) {
      const districtKey = `district:${selectedRegion}:${selectedCity}:${selectedDistrict}`
      if (coordinates[districtKey]) {
        return coordinates[districtKey]
      }
    }

    if (selectedCity && selectedRegion) {
      const cityKey = `city:${selectedRegion}:${selectedCity}`
      if (coordinates[cityKey]) {
        return coordinates[cityKey]
      }
    }

    if (selectedRegion) {
      const regionKey = `region:${selectedRegion}`
      if (coordinates[regionKey]) {
        return coordinates[regionKey]
      }
    }

    return null
  }

  // Get zoom level based on selection
  const getZoomLevel = (): number => {
    if (selectedDistrict) return 14
    if (selectedCity) return 12
    if (selectedRegion) return 8
    return 5
  }

  // Filter meters based on current selection
  const getFilteredMeters = (): Meter[] => {
    let filtered = [...generatedMeters]

    // Apply region filter
    if (selectedRegion) {
      filtered = filtered.filter((meter) => meter.region === selectedRegion)
    }

    // Apply city filter
    if (selectedCity) {
      filtered = filtered.filter((meter) => meter.city === selectedCity)
    }

    // Apply district filter
    if (selectedDistrict) {
      filtered = filtered.filter((meter) => meter.district === selectedDistrict)
    }

    // Apply meter ID search
    if (meterIdSearch) {
      filtered = filtered.filter((meter) => meter.id.toLowerCase().includes(meterIdSearch.toLowerCase()))
    }

    // Apply status filters
    filtered = filtered.filter((meter) => {
      // If all filters are off, show all meters
      const allFiltersOff = Object.values(statusFilters).every((value) => !value)
      if (allFiltersOff) return true

      return statusFilters[meter.status]
    })

    return filtered
  }

  // Update the map initialization to zoom to selected location when filter changes
  useEffect(() => {
    // Skip if no data yet or if data is still loading
    if (regions.length === 0 || dataLoading) return

    // Dynamic import of Leaflet to ensure it only runs on client
    const initMap = async () => {
      try {
        setLoading(true)

        // Import Leaflet and its CSS
        const L = (await import("leaflet")).default
        await import("leaflet/dist/leaflet.css")

        // Clean up previous map instance if it exists
        if (leafletMapRef.current) {
          leafletMapRef.current.remove()
          leafletMapRef.current = null
        }

        // Clear markers array
        markersRef.current = []

        // Make sure the map container exists and component is still mounted
        if (!mapRef.current) return

        // Create map with specific options to prevent memory leaks
        const map = L.map(mapRef.current, {
          attributionControl: true,
          zoomControl: true,
          closePopupOnClick: true,
          maxBoundsViscosity: 1.0,
        })

        // Get coordinates and zoom level based on selection
        const selectedCoords = getSelectedCoordinates()
        const zoomLevel = getZoomLevel()

        if (selectedCoords) {
          map.setView(selectedCoords, zoomLevel)
        } else {
          // Default view of Saudi Arabia
          map.setView([24.7136, 46.6753], 5)
        }

        // Add tile layer based on view preference
        if (satelliteView) {
          L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
            attribution:
              "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community",
          }).addTo(map)
        } else {
          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          }).addTo(map)
        }

        // Save map reference
        leafletMapRef.current = map

        // Get filtered meters
        const filteredMeters = getFilteredMeters()

        // Add markers (limited number) as circles instead of pins
        const displayMeters = filteredMeters.slice(0, 50) // Reduced number to prevent performance issues

        displayMeters.forEach((meter) => {
          // Use circleMarker instead of marker for better reliability and appearance
          const circleColor = getMeterStatusColor(meter.status)
          const marker = L.circleMarker([meter.lat, meter.lng], {
            radius: 6,
            fillColor: circleColor,
            color: "#fff",
            weight: 1,
            opacity: 1,
            fillOpacity: 0.8,
          })
            .addTo(map)
            .bindPopup(
              `
<div class="popup-content">
<h3 class="text-lg font-semibold">${meter.id}</h3>
<div class="mt-2 space-y-1">
  <p><span class="font-medium">Model:</span> ${meter.model}</p>
  <p><span class="font-medium">Serial Number:</span> ${meter.serialNumber}</p>
  <p><span class="font-medium">Status:</span> ${meter.status}</p>
  <p><span class="font-medium">Reading:</span> ${meter.lastReading} m³</p>
  <p><span class="font-medium">Install Date:</span> ${meter.installDate}</p>
  <p><span class="font-medium">Type:</span> ${meter.type}</p>
  <p><span class="font-medium">Battery Level:</span> ${meter.batteryLevel}%</p>
  ${meter.alertType ? `<p><span class="font-medium">Alert:</span> ${meter.alertType}</p>` : ""}
  ${meter.maintenanceType ? `<p><span class="font-medium">Maintenance:</span> ${meter.maintenanceType}</p>` : ""}
</div>
<div class="mt-3 flex space-x-2">
  <button class="info-button bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm flex items-center" data-meter-id="${meter.id}">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" class="mr-1"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
    View Details
  </button>
</div>
</div>
`,
            )

          // Add event listener for the info button after popup is opened
          marker.on("popupopen", () => {
            const infoButton = document.querySelector(".info-button")
            if (infoButton) {
              infoButton.addEventListener("click", function (this: HTMLElement) {
                const meterId = this.getAttribute("data-meter-id")
                window.location.href = `/meter-management?meterId=${meterId}`
              })
            }
          })

          markersRef.current.push(marker)
        })

        // Add a slight delay to ensure map is fully rendered
        const timer = setTimeout(() => {
          if (leafletMapRef.current) {
            leafletMapRef.current.invalidateSize()
          }
          setLoading(false)
        }, 100)

        // Return cleanup function
        return () => {
          clearTimeout(timer)
        }
      } catch (error) {
        console.error("Error initializing map:", error)
        setLoading(false)
      }
    }

    initMap()

    // Cleanup function
    return () => {
      if (leafletMapRef.current) {
        // First remove all markers to prevent memory leaks
        markersRef.current.forEach((marker) => {
          if (marker && typeof marker.remove === "function") {
            marker.remove()
          }
        })
        markersRef.current = []

        // Then remove the map
        if (leafletMapRef.current && typeof leafletMapRef.current.remove === "function") {
          leafletMapRef.current.remove()
        }
        leafletMapRef.current = null
      }
    }
  }, [
    selectedRegion,
    selectedCity,
    selectedDistrict,
    regions,
    dataLoading,
    satelliteView,
    meterIdSearch,
    statusFilters,
    generatedMeters,
  ])

  // Handle region selection
  const handleRegionSelect = (region: string) => {
    setSelectedRegion(region)
    setSelectedCity(null)
    setSelectedDistrict(null)
    setRegionOpen(false)
  }

  // Handle city selection
  const handleCitySelect = (city: string) => {
    setSelectedCity(city)
    setSelectedDistrict(null)
    setCityOpen(false)
  }

  // Handle district selection
  const handleDistrictSelect = (district: string) => {
    setSelectedDistrict(district)
    setDistrictOpen(false)
  }

  // Get filtered cities based on selected region
  const getFilteredCities = (): string[] => {
    if (!selectedRegion || !cities[selectedRegion]) return []
    return cities[selectedRegion]
  }

  // Get filtered districts based on selected city
  const getFilteredDistricts = (): string[] => {
    if (!selectedRegion || !selectedCity) return []
    const cityKey = `${selectedRegion}:${selectedCity}`
    return districts[cityKey] || []
  }

  // Get active filter count
  const getActiveFilterCount = () => {
    return Object.values(statusFilters).filter((value) => !value).length
  }

  // Count meters by status
  const countMetersByStatus = (status: MeterStatus) => {
    return getFilteredMeters().filter((meter) => meter.status === status).length
  }

  // Update the return JSX to include fullscreen button and container ref
  return (
    <div
      ref={mapContainerRef}
      className={`flex ${isFullscreen ? "h-screen fixed inset-0 z-[9000] bg-background" : "h-[500px]"} w-full flex-col rounded-lg border ${isFullscreen ? "fullscreen-map-container" : ""}`}
    >
      <div className="flex items-center justify-between gap-2 border-b p-2 bg-secondary">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          {/* Region Selector with Search */}
          <Popover open={regionOpen} onOpenChange={setRegionOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 justify-start">
                {selectedRegion || "Region"}
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="p-0 z-[30000]"
              align="start"
              side="bottom"
              sideOffset={5}
              style={{ position: "fixed" }}
            >
              <Command>
                <CommandInput placeholder="Search regions..." className="h-9" />
                <CommandList>
                  <CommandEmpty>No region found.</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      onSelect={() => {
                        setSelectedRegion(null)
                        setSelectedCity(null)
                        setSelectedDistrict(null)
                        setRegionOpen(false)
                      }}
                      className="cursor-pointer"
                    >
                      <Check className={cn("mr-2 h-4 w-4", !selectedRegion ? "opacity-100" : "opacity-0")} />
                      All Regions
                    </CommandItem>
                    {regions.map((region) => (
                      <CommandItem key={region} onSelect={() => handleRegionSelect(region)} className="cursor-pointer">
                        <Check
                          className={cn("mr-2 h-4 w-4", selectedRegion === region ? "opacity-100" : "opacity-0")}
                        />
                        {region}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          {/* City Selector with Search */}
          <Popover open={cityOpen} onOpenChange={setCityOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="h-8 justify-start"
                disabled={!selectedRegion || dataLoading}
              >
                {selectedCity || "City"}
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="p-0 z-[30000]"
              align="start"
              side="bottom"
              sideOffset={5}
              style={{ position: "fixed" }}
            >
              <Command>
                <CommandInput placeholder="Search cities..." className="h-9" />
                <CommandList>
                  <CommandEmpty>No city found.</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      onSelect={() => {
                        setSelectedCity(null)
                        setSelectedDistrict(null)
                        setCityOpen(false)
                      }}
                      className="cursor-pointer"
                    >
                      <Check className={cn("mr-2 h-4 w-4", !selectedCity ? "opacity-100" : "opacity-0")} />
                      All Cities
                    </CommandItem>
                    {getFilteredCities().map((city) => (
                      <CommandItem key={city} onSelect={() => handleCitySelect(city)} className="cursor-pointer">
                        <Check className={cn("mr-2 h-4 w-4", selectedCity === city ? "opacity-100" : "opacity-0")} />
                        {city}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          {/* District Selector with Search */}
          <Popover open={districtOpen} onOpenChange={setDistrictOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 justify-start" disabled={!selectedCity || dataLoading}>
                {selectedDistrict || "District"}
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="p-0 z-[30000]"
              align="start"
              side="bottom"
              sideOffset={5}
              style={{ position: "fixed" }}
            >
              <Command>
                <CommandInput placeholder="Search districts..." className="h-9" />
                <CommandList>
                  <CommandEmpty>No district found.</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      onSelect={() => {
                        setSelectedDistrict(null)
                        setDistrictOpen(false)
                      }}
                      className="cursor-pointer"
                    >
                      <Check className={cn("mr-2 h-4 w-4", !selectedDistrict ? "opacity-100" : "opacity-0")} />
                      All Districts
                    </CommandItem>
                    {getFilteredDistricts().map((district) => (
                      <CommandItem
                        key={district}
                        onSelect={() => handleDistrictSelect(district)}
                        className="cursor-pointer"
                      >
                        <Check
                          className={cn("mr-2 h-4 w-4", selectedDistrict === district ? "opacity-100" : "opacity-0")}
                        />
                        {district}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          {/* Meter ID Search */}
          <div className="relative flex-grow max-w-xs">
            <input
              type="text"
              placeholder="Search Water Meter ID"
              value={meterIdSearch}
              onChange={handleMeterIdSearch}
              className="h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
            {meterIdSearch && (
              <button
                onClick={() => setMeterIdSearch("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <span className="sr-only">Clear</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            )}
          </div>

          {/* Status Filter */}
          <Popover open={filterOpen} onOpenChange={setFilterOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 relative">
                <Filter className="h-4 w-4 mr-2" />
                <span>Status</span>
                {getActiveFilterCount() > 0 && (
                  <Badge className="ml-1 h-5 w-5 p-0 flex items-center justify-center rounded-full">
                    {getActiveFilterCount()}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-3 z-[30000]" align="start" style={{ position: "fixed" }}>
              <div className="space-y-3">
                <h4 className="font-medium text-sm">Filter by Status</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="filter-active"
                      checked={statusFilters.Active}
                      onCheckedChange={() => handleStatusFilterChange("Active")}
                    />
                    <Label htmlFor="filter-active" className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <div className="h-3 w-3 rounded-full bg-[#00a8e8] mr-2"></div>
                        Active
                      </div>
                      <Badge variant="outline" className="ml-auto">
                        {countMetersByStatus("Active")}
                      </Badge>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="filter-inactive"
                      checked={statusFilters.Inactive}
                      onCheckedChange={() => handleStatusFilterChange("Inactive")}
                    />
                    <Label htmlFor="filter-inactive" className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <div className="h-3 w-3 rounded-full bg-[#ff4757] mr-2"></div>
                        Inactive
                      </div>
                      <Badge variant="outline" className="ml-auto">
                        {countMetersByStatus("Inactive")}
                      </Badge>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="filter-maintenance"
                      checked={statusFilters.Maintenance}
                      onCheckedChange={() => handleStatusFilterChange("Maintenance")}
                    />
                    <Label htmlFor="filter-maintenance" className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <div className="h-3 w-3 rounded-full bg-[#ffa502] mr-2"></div>
                        Maintenance
                      </div>
                      <Badge variant="outline" className="ml-auto">
                        {countMetersByStatus("Maintenance")}
                      </Badge>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="filter-alert"
                      checked={statusFilters.Alert}
                      onCheckedChange={() => handleStatusFilterChange("Alert")}
                    />
                    <Label htmlFor="filter-alert" className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <div className="h-3 w-3 rounded-full bg-[#7b19ff] mr-2"></div>
                        Alert
                      </div>
                      <Badge variant="outline" className="ml-auto">
                        {countMetersByStatus("Alert")}
                      </Badge>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="filter-new"
                      checked={statusFilters.New}
                      onCheckedChange={() => handleStatusFilterChange("New")}
                    />
                    <Label htmlFor="filter-new" className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <div className="h-3 w-3 rounded-full bg-[#2ed573] mr-2"></div>
                        New Installation
                      </div>
                      <Badge variant="outline" className="ml-auto">
                        {countMetersByStatus("New")}
                      </Badge>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="filter-replacement"
                      checked={statusFilters.Replacement}
                      onCheckedChange={() => handleStatusFilterChange("Replacement")}
                    />
                    <Label htmlFor="filter-replacement" className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <div className="h-3 w-3 rounded-full bg-[#9c88ff] mr-2"></div>
                        Replacement
                      </div>
                      <Badge variant="outline" className="ml-auto">
                        {countMetersByStatus("Replacement")}
                      </Badge>
                    </Label>
                  </div>
                </div>
                <div className="flex justify-between pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setStatusFilters({
                        Active: true,
                        Inactive: true,
                        Maintenance: true,
                        Alert: true,
                        New: true,
                        Replacement: true,
                      })
                      setFilterOpen(false)
                    }}
                  >
                    Reset
                  </Button>
                  <Button size="sm" onClick={() => setFilterOpen(false)}>
                    Apply
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8" onClick={() => setSatelliteView(!satelliteView)}>
            {satelliteView ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 mr-2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="3" y1="15" x2="21" y2="15"></line>
                  <line x1="9" y1="3" x2="9" y2="21"></line>
                  <line x1="15" y1="3" x2="15" y2="21"></line>
                </svg>
                <span className="sr-only md:not-sr-only md:inline-block">Map View</span>
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 mr-2"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <line x1="12" y1="2" x2="12" y2="22"></line>
                </svg>
                <span className="sr-only md:not-sr-only md:inline-block">Satellite</span>
              </>
            )}
          </Button>

          <Button variant="outline" size="sm" className="h-8" onClick={toggleFullscreen}>
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span className="ml-2 sr-only md:not-sr-only md:inline-block">
              {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            </span>
          </Button>
        </div>
      </div>

      <div className="relative flex-1">
        {(loading || dataLoading) && (
          <div className="absolute inset-0 flex items-center justify-center bg-secondary/20 z-10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Loading map...</span>
          </div>
        )}

        <div ref={mapRef} className="h-full w-full map-container" style={{ position: "relative", zIndex: "1" }} />

        {/* Map Legend */}
        <div className="absolute bottom-2 right-2 z-[1000] rounded-md bg-card p-2 shadow-md map-legend">
          <h4 className="mb-1 text-xs font-medium text-foreground">Meter Status</h4>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-[#00a8e8]"></div>
            <span className="text-xs text-foreground">Active</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-[#ff4757]"></div>
            <span className="text-xs text-foreground">Inactive</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-[#ffa502]"></div>
            <span className="text-xs text-foreground">Maintenance</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-[#7b19ff]"></div>
            <span className="text-xs text-foreground">Alert</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-[#2ed573]"></div>
            <span className="text-xs text-foreground">New Installation</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-[#9c88ff]"></div>
            <span className="text-xs text-foreground">Replacement</span>
          </div>
        </div>
      </div>
    </div>
  )
}

