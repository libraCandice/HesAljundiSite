"use client"

import { useState, useEffect } from "react"
import {
  Battery,
  Filter,
  HardDrive,
  Plus,
  RefreshCw,
  Search,
  Settings,
  CheckCircle,
  Wrench,
  Link,
  Link2OffIcon as LinkOff,
  Calendar,
  X,
} from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Update the meters data structure to include the new fields
const meters = [
  {
    id: "M-5432",
    serialNumber: "SN-12345",
    model: "AquaFlow X1",
    size: "1 inch",
    manufactureDate: "2022-01-10",
    installDate: "2022-05-15",
    workOrderId: "WO-1234",
    location: "Riyadh",
    coordinates: "24.7136/46.6753",
    status: "Active",
    lastReading: 245.6,
    lastReadingDate: "2023-04-15",
    batteryLevel: 85,
    batteryLifeDays: 320,
    valveIdBind: "V-5432",
  },
  {
    id: "M-2341",
    serialNumber: "SN-67890",
    model: "AquaFlow X2",
    size: "3/4 inch",
    manufactureDate: "2022-02-05",
    installDate: "2022-06-22",
    workOrderId: "WO-2345",
    location: "Makkah",
    coordinates: "21.3891/39.8579",
    status: "Active",
    lastReading: 123.2,
    lastReadingDate: "2023-04-12",
    batteryLevel: 92,
    batteryLifeDays: 410,
    valveIdBind: "V-2341",
  },
  {
    id: "M-7890",
    serialNumber: "SN-24680",
    model: "HydroMeter Pro",
    size: "1/2 inch",
    manufactureDate: "2022-03-15",
    installDate: "2022-07-10",
    workOrderId: "WO-3456",
    location: "Madinah",
    coordinates: "24.5247/39.5692",
    status: "Active",
    lastReading: 567.8,
    lastReadingDate: "2023-04-10",
    batteryLevel: 78,
    batteryLifeDays: 280,
    valveIdBind: "V-7890",
  },
  {
    id: "M-3456",
    serialNumber: "SN-13579",
    model: "AquaFlow X1",
    size: "1 inch",
    manufactureDate: "2022-04-20",
    installDate: "2022-08-05",
    workOrderId: "WO-4567",
    location: "Eastern Province",
    coordinates: "26.3927/50.1815",
    status: "Inactive",
    lastReading: 89.4,
    lastReadingDate: "2023-03-05",
    batteryLevel: 15,
    batteryLifeDays: 45,
    valveIdBind: "V-3456",
  },
  {
    id: "M-9012",
    serialNumber: "SN-97531",
    model: "HydroMeter Pro",
    size: "2 inch",
    manufactureDate: "2022-05-12",
    installDate: "2022-09-18",
    workOrderId: "WO-5678",
    location: "Asir",
    coordinates: "18.2164/42.5053",
    status: "Active",
    lastReading: 321.7,
    lastReadingDate: "2023-04-14",
    batteryLevel: 65,
    batteryLifeDays: 210,
    valveIdBind: "V-9012",
  },
  {
    id: "M-6789",
    serialNumber: "SN-86420",
    model: "WaterSense 3000",
    size: "1/2 inch",
    manufactureDate: "2022-06-25",
    installDate: "2022-10-30",
    workOrderId: "WO-6789",
    location: "Tabuk",
    coordinates: "28.3998/36.5715",
    status: "Maintenance",
    lastReading: 456.3,
    lastReadingDate: "2023-03-20",
    batteryLevel: 42,
    batteryLifeDays: 120,
    valveIdBind: null,
  },
  {
    id: "M-2345",
    serialNumber: "SN-75319",
    model: "AquaFlow X2",
    size: "3/4 inch",
    manufactureDate: "2022-07-15",
    installDate: "2022-11-12",
    workOrderId: "WO-7890",
    location: "Hail",
    coordinates: "27.5114/41.7208",
    status: "Active",
    lastReading: 178.9,
    lastReadingDate: "2023-04-13",
    batteryLevel: 88,
    batteryLifeDays: 380,
    valveIdBind: "V-2345",
  },
  {
    id: "M-8901",
    serialNumber: "SN-24680",
    model: "WaterSense 3000",
    size: "1 inch",
    manufactureDate: "2022-08-10",
    installDate: "2022-12-05",
    workOrderId: "WO-8901",
    location: "Northern Borders",
    coordinates: "30.0000/42.0000",
    status: "Active",
    lastReading: 634.1,
    lastReadingDate: "2023-04-11",
    batteryLevel: 72,
    batteryLifeDays: 250,
    valveIdBind: "V-8901",
  },
  {
    id: "M-4567",
    serialNumber: "SN-36925",
    model: "AquaFlow X1",
    size: "1/2 inch",
    manufactureDate: "2022-09-05",
    installDate: "2023-01-20",
    workOrderId: "WO-9012",
    location: "Jazan",
    coordinates: "16.8892/42.5511",
    status: "Inactive",
    lastReading: 92.5,
    lastReadingDate: "2023-03-01",
    batteryLevel: 23,
    batteryLifeDays: 60,
    valveIdBind: null,
  },
  {
    id: "M-0123",
    serialNumber: "SN-14703",
    model: "HydroMeter Pro",
    size: "2 inch",
    manufactureDate: "2022-10-15",
    installDate: "2023-02-15",
    workOrderId: "WO-0123",
    location: "Najran",
    coordinates: "17.4922/44.1277",
    status: "Active",
    lastReading: 287.6,
    lastReadingDate: "2023-04-15",
    batteryLevel: 81,
    batteryLifeDays: 340,
    valveIdBind: "V-0123",
  },
  {
    id: "M-1234",
    serialNumber: "SN-56789",
    model: "AquaFlow X1",
    size: "3/4 inch",
    manufactureDate: "2022-11-20",
    installDate: "2023-03-10",
    workOrderId: "WO-1235",
    location: "Riyadh",
    coordinates: "24.7741/46.7388",
    status: "Inactive",
    lastReading: 145.2,
    lastReadingDate: "2023-03-15",
    batteryLevel: 18,
    batteryLifeDays: 50,
    valveIdBind: null,
  },
  {
    id: "M-5678",
    serialNumber: "SN-98765",
    model: "HydroMeter Pro",
    size: "1 inch",
    manufactureDate: "2022-12-10",
    installDate: "2023-04-05",
    workOrderId: "WO-2346",
    location: "Makkah",
    coordinates: "21.4225/39.8261",
    status: "Maintenance",
    lastReading: 278.9,
    lastReadingDate: "2023-04-01",
    batteryLevel: 45,
    batteryLifeDays: 130,
    valveIdBind: "V-5678",
  },
  {
    id: "M-9876",
    serialNumber: "SN-54321",
    model: "WaterSense 3000",
    size: "1/2 inch",
    manufactureDate: "2023-01-15",
    installDate: "2023-05-20",
    workOrderId: "WO-3457",
    location: "Madinah",
    coordinates: "24.4672/39.6150",
    status: "Maintenance",
    lastReading: 321.5,
    lastReadingDate: "2023-05-15",
    batteryLevel: 38,
    batteryLifeDays: 110,
    valveIdBind: null,
  },
  {
    id: "M-5555",
    serialNumber: "SN-55555",
    model: "AquaFlow X2",
    size: "2 inch",
    manufactureDate: "2023-02-05",
    installDate: "2023-06-15",
    workOrderId: "WO-4568",
    location: "Eastern Province",
    coordinates: "26.4207/50.0887",
    status: "Active",
    lastReading: 432.7,
    lastReadingDate: "2023-04-14",
    batteryLevel: 95,
    batteryLifeDays: 430,
    valveIdBind: null,
  },
  {
    id: "M-7777",
    serialNumber: "SN-77777",
    model: "HydroMeter Pro",
    size: "3/4 inch",
    manufactureDate: "2023-03-10",
    installDate: "2023-07-01",
    workOrderId: "WO-5679",
    location: "Asir",
    coordinates: "18.2463/42.5129",
    status: "Inactive",
    lastReading: 112.3,
    lastReadingDate: "2023-03-25",
    batteryLevel: 12,
    batteryLifeDays: 35,
    valveIdBind: null,
  },
  {
    id: "M-1111",
    serialNumber: "SN-11111",
    model: "WaterSense 3000",
    size: "1 inch",
    manufactureDate: "2023-04-15",
    installDate: "2023-08-25",
    workOrderId: "WO-1201",
    location: "Riyadh",
    coordinates: "24.6911/46.7081",
    status: "Replacement",
    lastReading: 187.3,
    lastReadingDate: "2023-04-05",
    batteryLevel: 35,
    batteryLifeDays: 90,
    valveIdBind: "V-1111",
  },
  {
    id: "M-3333",
    serialNumber: "SN-33333",
    model: "AquaFlow X2",
    size: "3/4 inch",
    manufactureDate: "2023-01-20",
    installDate: "2023-05-10",
    workOrderId: "WO-9999",
    location: "Jeddah",
    coordinates: "21.5433/39.1728",
    status: "Replacement",
    lastReading: 78.4,
    lastReadingDate: "2023-04-02",
    batteryLevel: 28,
    batteryLifeDays: 70,
    valveIdBind: null,
  },
]

export default function MeterManagementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string[]>([])
  const [batteryLevelRange, setBatteryLevelRange] = useState<[number, number]>([0, 100])
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: "2022-01-01",
    end: "2023-12-31",
  })
  const router = useRouter()
  const searchParams = useSearchParams()
  const highlightedMeterId = searchParams.get("meterId")

  // Filter meters based on status
  const activeMeters = meters.filter((meter) => meter.status === "Active")
  const inactiveMeters = meters.filter((meter) => meter.status === "Inactive")
  const maintenanceMeters = meters.filter((meter) => meter.status === "Maintenance")
  const replacementMeters = meters.filter((meter) => meter.status === "Replacement")

  // Function to navigate to valve details
  const navigateToValve = (valveId) => {
    if (valveId) {
      router.push(`/valve-management?valveId=${valveId}`)
    }
  }

  // Function to navigate to work order
  const navigateToWorkOrder = (workOrderId) => {
    if (workOrderId) {
      router.push(`/work-order-management?workOrderId=${workOrderId}`)
    }
  }

  // Function to add a filter
  const addFilter = (filter: string) => {
    if (!activeFilters.includes(filter)) {
      setActiveFilters([...activeFilters, filter])
    }
  }

  // Function to remove a filter
  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter((f) => f !== filter))
  }

  // Function to clear all filters
  const clearAllFilters = () => {
    setActiveFilters([])
    setStatusFilter([])
    setBatteryLevelRange([0, 100])
    setDateRange({ start: "2022-01-01", end: "2023-12-31" })
    setSearchTerm("")
  }

  // Function to toggle status filter
  const toggleStatusFilter = (status: string) => {
    if (statusFilter.includes(status)) {
      setStatusFilter(statusFilter.filter((s) => s !== status))
      removeFilter(`Status: ${status}`)
    } else {
      setStatusFilter([...statusFilter, status])
      addFilter(`Status: ${status}`)
    }
  }

  // Function to update battery level range
  const updateBatteryLevelRange = (range: [number, number]) => {
    setBatteryLevelRange(range)
    // Remove any existing battery level range filters
    setActiveFilters(activeFilters.filter((f) => !f.startsWith("Battery:")))
    // Add the new battery level range filter
    addFilter(`Battery: ${range[0]}% - ${range[1]}%`)
  }

  // Function to update date range
  const updateDateRange = (start: string, end: string) => {
    setDateRange({ start, end })
    // Remove any existing date range filters
    setActiveFilters(activeFilters.filter((f) => !f.startsWith("Install Date:")))
    // Add the new date range filter
    addFilter(`Install Date: ${start} to ${end}`)
  }

  // Function to filter meters based on search term and active filters
  const filterMeters = (metersToFilter) => {
    // If there's a highlighted meter ID from URL, prioritize showing it
    if (highlightedMeterId) {
      const highlightedMeter = metersToFilter.find((meter) => meter.id === highlightedMeterId)
      if (highlightedMeter) {
        return [highlightedMeter]
      }
    }

    if (!searchTerm && activeFilters.length === 0) return metersToFilter

    return metersToFilter.filter((meter) => {
      // Apply search term filter
      if (
        searchTerm &&
        !meter.id.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !meter.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !meter.location.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !meter.model.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !(meter.valveIdBind && meter.valveIdBind.toLowerCase().includes(searchTerm.toLowerCase()))
      ) {
        return false
      }

      // Apply status filter
      if (statusFilter.length > 0 && !statusFilter.includes(meter.status)) {
        return false
      }

      // Apply battery level range filter
      if (meter.batteryLevel < batteryLevelRange[0] || meter.batteryLevel > batteryLevelRange[1]) {
        return false
      }

      // Apply date range filter
      const installDate = new Date(meter.installDate)
      const startDate = new Date(dateRange.start)
      const endDate = new Date(dateRange.end)
      if (installDate < startDate || installDate > endDate) {
        return false
      }

      return true
    })
  }

  // Add this after other useEffect hooks
  useEffect(() => {
    if (highlightedMeterId) {
      // Set the appropriate tab based on the meter's status
      const highlightedMeter = meters.find((meter) => meter.id === highlightedMeterId)
      if (highlightedMeter) {
        // Find the element and scroll to it
        setTimeout(() => {
          const element = document.getElementById(`meter-row-${highlightedMeterId}`)
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" })
          }
        }, 500)
      }
    }
  }, [highlightedMeterId])

  // Update the renderMeterTable function to include the new columns
  const renderMeterTable = (metersToDisplay) => (
    <div className="rounded-md border responsive-table-container overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Meter ID</TableHead>
            <TableHead>Serial Number</TableHead>
            <TableHead>Model</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Manufacture Date</TableHead>
            <TableHead>Install Date</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last Reading</TableHead>
            <TableHead>Battery</TableHead>
            <TableHead>Battery Life</TableHead>
            <TableHead>Valve ID Bind</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {metersToDisplay.length > 0 ? (
            metersToDisplay.map((meter) => (
              <TableRow
                key={meter.id}
                id={`meter-row-${meter.id}`}
                className={highlightedMeterId === meter.id ? "bg-primary/10" : ""}
              >
                <TableCell className="font-medium">{meter.id}</TableCell>
                <TableCell>{meter.serialNumber}</TableCell>
                <TableCell>{meter.model}</TableCell>
                <TableCell>{meter.size}</TableCell>
                <TableCell>{meter.manufactureDate}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span>{meter.installDate}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex items-center gap-1 text-blue-600 hover:bg-transparent h-5 p-0 text-xs"
                      onClick={() => navigateToWorkOrder(meter.workOrderId)}
                    >
                      <Link className="h-3.5 w-3.5" />
                      {meter.workOrderId}
                    </Button>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span>{meter.location}</span>
                    <span className="text-xs text-muted-foreground">x/y: {meter.coordinates}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      meter.status === "Active"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                        : meter.status === "Inactive"
                          ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                          : meter.status === "Maintenance"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                            : meter.status === "Replacement"
                              ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
                              : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                    }`}
                  >
                    {meter.status}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span>{meter.lastReading} m³</span>
                    <span className="text-xs text-muted-foreground">{meter.lastReadingDate}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Battery
                      className={`h-4 w-4 ${
                        meter.batteryLevel > 70
                          ? "text-green-600"
                          : meter.batteryLevel > 30
                            ? "text-yellow-600"
                            : "text-red-600"
                      }`}
                    />
                    <span>{meter.batteryLevel}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span>{meter.batteryLifeDays} days</span>
                  </div>
                </TableCell>
                <TableCell>
                  {meter.valveIdBind ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex items-center gap-1 text-blue-600 hover:bg-transparent"
                      onClick={() => navigateToValve(meter.valveIdBind)}
                    >
                      <Link className="h-3.5 w-3.5" />
                      {meter.valveIdBind}
                    </Button>
                  ) : (
                    <span className="flex items-center text-muted-foreground text-xs">
                      <LinkOff className="h-3.5 w-3.5 mr-1" />
                      Not bound
                    </span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <Settings className="h-4 w-4" />
                    <span className="sr-only">Settings</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={13} className="h-24 text-center">
                No meters found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )

  // Function to render search and filter controls
  const renderControls = (placeholder = "Search meters...") => (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder={placeholder}
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-2">
        <Popover open={showAdvancedFilters} onOpenChange={setShowAdvancedFilters}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Advanced Filter
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="space-y-4">
              <h4 className="font-medium">Filter Meters</h4>

              <div className="space-y-2">
                <h5 className="text-sm font-medium">Status</h5>
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="status-active"
                      checked={statusFilter.includes("Active")}
                      onCheckedChange={() => toggleStatusFilter("Active")}
                    />
                    <label htmlFor="status-active" className="text-sm">
                      Active
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="status-inactive"
                      checked={statusFilter.includes("Inactive")}
                      onCheckedChange={() => toggleStatusFilter("Inactive")}
                    />
                    <label htmlFor="status-inactive" className="text-sm">
                      Inactive
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="status-maintenance"
                      checked={statusFilter.includes("Maintenance")}
                      onCheckedChange={() => toggleStatusFilter("Maintenance")}
                    />
                    <label htmlFor="status-maintenance" className="text-sm">
                      Maintenance
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="status-replacement"
                      checked={statusFilter.includes("Replacement")}
                      onCheckedChange={() => toggleStatusFilter("Replacement")}
                    />
                    <label htmlFor="status-replacement" className="text-sm">
                      Replacement
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h5 className="text-sm font-medium">Battery Level (%)</h5>
                  <span className="text-xs text-muted-foreground">
                    {batteryLevelRange[0]} - {batteryLevelRange[1]}%
                  </span>
                </div>
                <Slider
                  defaultValue={batteryLevelRange}
                  min={0}
                  max={100}
                  step={5}
                  onValueChange={(value) => updateBatteryLevelRange(value as [number, number])}
                />
              </div>

              <div className="space-y-2">
                <h5 className="text-sm font-medium">Install Date Range</h5>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-xs">From</label>
                    <Input
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => updateDateRange(e.target.value, dateRange.end)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs">To</label>
                    <Input
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => updateDateRange(dateRange.start, e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="text-sm font-medium">Model</h5>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Models</SelectItem>
                    <SelectItem value="aquaflow-x1">AquaFlow X1</SelectItem>
                    <SelectItem value="aquaflow-x2">AquaFlow X2</SelectItem>
                    <SelectItem value="hydro-pro">HydroMeter Pro</SelectItem>
                    <SelectItem value="watersense">WaterSense 3000</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-between pt-2">
                <Button variant="outline" size="sm" onClick={clearAllFilters}>
                  Reset
                </Button>
                <Button size="sm" onClick={() => setShowAdvancedFilters(false)}>
                  Apply Filters
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Button variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              Date Range
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Select Date Range</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Start Date</label>
                  <Input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">End Date</label>
                  <Input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button onClick={() => updateDateRange(dateRange.start, dateRange.end)}>Apply</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )

  // Function to filter meters based on search term and active filters

  // Determine which tab to show based on highlighted meter
  const getDefaultTab = () => {
    if (!highlightedMeterId) return "all"

    const highlightedMeter = meters.find((meter) => meter.id === highlightedMeterId)
    if (!highlightedMeter) return "all"

    if (highlightedMeter.status === "Active") return "active"
    if (highlightedMeter.status === "Inactive") return "inactive"
    if (highlightedMeter.status === "Maintenance") return "maintenance"
    if (highlightedMeter.status === "Replacement") return "replacement"

    return "all"
  }

  return (
    <>
      <MainNav />
      <div className="flex flex-1">
        <Sidebar className={sidebarOpen ? "" : "hidden"} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "Meter Management", href: "/meter-management" }]} />
            <div className="flex items-center">
              <HardDrive className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Meter Management</h1>
            </div>
          </div>

          {/* Active filters display */}
          {activeFilters.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium">Active Filters:</span>
                {activeFilters.map((filter) => (
                  <Badge key={filter} variant="secondary" className="flex items-center gap-1">
                    {filter}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-4 w-4 p-0 hover:bg-transparent"
                      onClick={() => removeFilter(filter)}
                    >
                      <X className="h-3 w-3" />
                      <span className="sr-only">Remove {filter} filter</span>
                    </Button>
                  </Badge>
                ))}
                <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={clearAllFilters}>
                  Clear All
                </Button>
              </div>
            </div>
          )}

          <Tabs defaultValue={getDefaultTab()} className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="all">All Meters ({meters.length})</TabsTrigger>
              <TabsTrigger value="active">Active ({activeMeters.length})</TabsTrigger>
              <TabsTrigger value="inactive">Inactive ({inactiveMeters.length})</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance ({maintenanceMeters.length})</TabsTrigger>
              <TabsTrigger value="replacement">Replacement ({replacementMeters.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Water Meters</CardTitle>
                      <CardDescription>Manage all water meters in the system</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Meter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls()}
                  {renderMeterTable(filterMeters(meters))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="active" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Active Meters</CardTitle>
                      <CardDescription>Manage active water meters in the system</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Meter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search active meters...")}
                  {renderMeterTable(filterMeters(activeMeters))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inactive" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Inactive Meters</CardTitle>
                      <CardDescription>Manage inactive water meters in the system</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Reactivate Selected
                      </Button>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Meter
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search inactive meters...")}
                  {renderMeterTable(filterMeters(inactiveMeters))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="maintenance" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Meters in Maintenance</CardTitle>
                      <CardDescription>Manage meters currently in maintenance</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Mark as Completed
                      </Button>
                      <Button>
                        <Wrench className="mr-2 h-4 w-4" />
                        Schedule Maintenance
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search maintenance meters...")}
                  {renderMeterTable(filterMeters(maintenanceMeters))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="replacement" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Meters for Replacement</CardTitle>
                      <CardDescription>Manage meters scheduled for replacement</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Complete Replacements
                      </Button>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Schedule Replacement
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search replacement meters...")}
                  {renderMeterTable(filterMeters(replacementMeters))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  )
}

