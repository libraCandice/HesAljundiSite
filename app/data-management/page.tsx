"use client"

import { useState } from "react"
import { Database, FileSpreadsheet, Filter, RefreshCw, Search, Upload, Calendar, X, Link } from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

// Function to convert data to CSV format
const convertToCSV = (data, headers) => {
  // Create the header row
  let csvContent = headers.join(",") + "\n"

  // Add each data row
  data.forEach((item) => {
    const row = headers.map((header) => {
      // Handle special formatting or missing data
      const value = item[header.toLowerCase().replace(/\s+/g, "")] || ""
      // Quote values that contain commas
      return typeof value === "string" && value.includes(",") ? `"${value}"` : value
    })
    csvContent += row.join(",") + "\n"
  })

  return csvContent
}

// Function to download data as CSV
const downloadCSV = (csvContent, fileName) => {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.setAttribute("href", url)
  link.setAttribute("download", fileName)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Mock data for readings
const readings = [
  {
    id: "R-1001",
    meterId: "M-5432",
    timestamp: "2023-12-01 08:30:22",
    value: 245.6,
    totalConsumption: 1245.8,
    forwardConsumption: 1250.3,
    reverseConsumption: 4.5,
    minFlowRate: 0.2,
    maxFlowRate: 2.8,
    avgConsumption: 1.2,
    instantFlowRate: 1.5,
    minWaterTemp: 8.2,
    maxWaterTemp: 12.5,
    avgWaterTemp: 10.3,
    instantWaterTemp: 9.8,
    minWaterPressure: 2.1,
    maxWaterPressure: 4.5,
    avgWaterPressure: 3.2,
    instantWaterPressure: 3.4,
    valveOpenPercentage: 100,
  },
  {
    id: "R-1002",
    meterId: "M-5432",
    timestamp: "2023-12-01 09:15:45",
    value: 123.2,
    totalConsumption: 876.4,
    forwardConsumption: 880.1,
    reverseConsumption: 3.7,
    minFlowRate: 0.1,
    maxFlowRate: 2.2,
    avgConsumption: 0.9,
    instantFlowRate: 1.1,
    minWaterTemp: 7.8,
    maxWaterTemp: 11.9,
    avgWaterTemp: 9.8,
    instantWaterTemp: 10.2,
    minWaterPressure: 2.3,
    maxWaterPressure: 4.2,
    avgWaterPressure: 3.4,
    instantWaterPressure: 3.1,
    valveOpenPercentage: 100,
  },
  {
    id: "R-1003",
    meterId: "M-7890",
    timestamp: "2023-12-01 10:22:18",
    value: 567.8,
    unit: "m³",
    status: "Valid",
    totalConsumption: 2345.6,
    forwardConsumption: 2350.2,
    reverseConsumption: 4.6,
    minFlowRate: 0.3,
    maxFlowRate: 3.1,
    avgConsumption: 1.5,
    instantFlowRate: 1.8,
    minWaterTemp: 8.5,
    maxWaterTemp: 13.1,
    avgWaterTemp: 10.8,
    instantWaterTemp: 11.2,
    minWaterPressure: 2.5,
    maxWaterPressure: 4.8,
    avgWaterPressure: 3.6,
    instantWaterPressure: 3.8,
    valveOpenPercentage: 75,
  },
  {
    id: "R-1004",
    meterId: "M-7890",
    timestamp: "2023-12-01 11:05:33",
    value: 89.4,
    unit: "m³",
    status: "Suspect",
    totalConsumption: 543.2,
    forwardConsumption: 545.8,
    reverseConsumption: 2.6,
    minFlowRate: 0.1,
    maxFlowRate: 1.9,
    avgConsumption: 0.7,
    instantFlowRate: 0.5,
    minWaterTemp: 7.5,
    maxWaterTemp: 11.2,
    avgWaterTemp: 9.3,
    instantWaterTemp: 8.9,
    minWaterPressure: 1.9,
    maxWaterPressure: 3.8,
    avgWaterPressure: 2.9,
    instantWaterPressure: 2.7,
    valveOpenPercentage: 50,
  },
  {
    id: "R-1005",
    meterId: "M-9012",
    timestamp: "2023-12-01 12:45:10",
    value: 321.7,
    unit: "m³",
    status: "Valid",
    totalConsumption: 1678.3,
    forwardConsumption: 1682.5,
    reverseConsumption: 4.2,
    minFlowRate: 0.2,
    maxFlowRate: 2.6,
    avgConsumption: 1.1,
    instantFlowRate: 1.3,
    minWaterTemp: 8.1,
    maxWaterTemp: 12.3,
    avgWaterTemp: 10.1,
    instantWaterTemp: 10.5,
    minWaterPressure: 2.2,
    maxWaterPressure: 4.3,
    avgWaterPressure: 3.3,
    instantWaterPressure: 3.5,
    valveOpenPercentage: 100,
  },
  {
    id: "R-1006",
    meterId: "M-9012",
    timestamp: "2023-12-01 13:30:55",
    value: 456.3,
    unit: "m³",
    status: "Invalid",
    totalConsumption: 2134.7,
    forwardConsumption: 2140.2,
    reverseConsumption: 5.5,
    minFlowRate: 0.0,
    maxFlowRate: 3.2,
    avgConsumption: 1.4,
    instantFlowRate: 0.0,
    minWaterTemp: 8.3,
    maxWaterTemp: 12.8,
    avgWaterTemp: 10.5,
    instantWaterTemp: 0.0,
    minWaterPressure: 0.0,
    maxWaterPressure: 4.6,
    avgWaterPressure: 3.5,
    instantWaterPressure: 0.0,
    valveOpenPercentage: 0,
  },
  {
    id: "R-1007",
    meterId: "M-2345",
    timestamp: "2023-12-01 14:20:40",
    value: 178.9,
    unit: "m³",
    status: "Valid",
    totalConsumption: 987.5,
    forwardConsumption: 990.8,
    reverseConsumption: 3.3,
    minFlowRate: 0.2,
    maxFlowRate: 2.3,
    avgConsumption: 1.0,
    instantFlowRate: 1.2,
    minWaterTemp: 7.9,
    maxWaterTemp: 12.0,
    avgWaterTemp: 9.9,
    instantWaterTemp: 10.1,
    minWaterPressure: 2.2,
    maxWaterPressure: 4.1,
    avgWaterPressure: 3.2,
    instantWaterPressure: 3.3,
    valveOpenPercentage: 100,
  },
  {
    id: "R-1008",
    meterId: "M-2345",
    timestamp: "2023-12-01 15:10:25",
    value: 634.1,
    unit: "m³",
    status: "Valid",
    totalConsumption: 2876.2,
    forwardConsumption: 2882.4,
    reverseConsumption: 6.2,
    minFlowRate: 0.3,
    maxFlowRate: 3.4,
    avgConsumption: 1.7,
    instantFlowRate: 2.0,
    minWaterTemp: 8.7,
    maxWaterTemp: 13.4,
    avgWaterTemp: 11.0,
    instantWaterTemp: 11.5,
    minWaterPressure: 2.6,
    maxWaterPressure: 5.0,
    avgWaterPressure: 3.8,
    instantWaterPressure: 4.0,
    valveOpenPercentage: 100,
  },
  {
    id: "R-1009",
    meterId: "M-4567",
    timestamp: "2023-12-01 16:05:12",
    value: 92.5,
    unit: "m³",
    status: "Suspect",
    totalConsumption: 567.8,
    forwardConsumption: 570.5,
    reverseConsumption: 2.7,
    minFlowRate: 0.1,
    maxFlowRate: 1.8,
    avgConsumption: 0.8,
    instantFlowRate: 0.6,
    minWaterTemp: 7.6,
    maxWaterTemp: 11.3,
    avgWaterTemp: 9.4,
    instantWaterTemp: 9.0,
    minWaterPressure: 2.0,
    maxWaterPressure: 3.9,
    avgWaterPressure: 3.0,
    instantWaterPressure: 2.8,
    valveOpenPercentage: 60,
  },
  {
    id: "R-1010",
    meterId: "M-4567",
    timestamp: "2023-12-01 17:30:08",
    value: 287.6,
    unit: "m³",
    status: "Valid",
    totalConsumption: 1432.9,
    forwardConsumption: 1436.8,
    reverseConsumption: 3.9,
    minFlowRate: 0.2,
    maxFlowRate: 2.5,
    avgConsumption: 1.1,
    instantFlowRate: 1.4,
    minWaterTemp: 8.0,
    maxWaterTemp: 12.2,
    avgWaterTemp: 10.0,
    instantWaterTemp: 10.3,
    minWaterPressure: 2.2,
    maxWaterPressure: 4.2,
    avgWaterPressure: 3.2,
    instantWaterPressure: 3.4,
    valveOpenPercentage: 100,
  },
]

// Mock data for events
const events = [
  {
    id: "E-2001",
    meterId: "M-5432",
    timestamp: "2023-12-01 08:45:00",
    type: "Reading",
    description: "Regular meter reading",
  },
  {
    id: "E-2002",
    meterId: "M-2341",
    timestamp: "2023-12-01 09:30:00",
    type: "Alarm",
    description: "High flow rate detected",
  },
  {
    id: "E-2003",
    meterId: "M-7890",
    timestamp: "2023-12-01 10:40:00",
    type: "Maintenance",
    description: "Scheduled maintenance",
  },
  {
    id: "E-2004",
    meterId: "M-3456",
    timestamp: "2023-12-01 11:20:00",
    type: "Reading",
    description: "Regular meter reading",
  },
  {
    id: "E-2005",
    meterId: "M-9012",
    timestamp: "2023-12-01 13:00:00",
    type: "Alarm",
    description: "Low water pressure detected",
  },
  {
    id: "E-2006",
    meterId: "M-6789",
    timestamp: "2023-12-01 13:45:00",
    type: "Reading",
    description: "Regular meter reading",
  },
  {
    id: "E-2007",
    meterId: "M-2345",
    timestamp: "2023-12-01 14:30:00",
    type: "Maintenance",
    description: "Valve adjustment",
  },
  {
    id: "E-2008",
    meterId: "M-8901",
    timestamp: "2023-12-01 15:20:00",
    type: "Reading",
    description: "Regular meter reading",
  },
  {
    id: "E-2009",
    meterId: "M-4567",
    timestamp: "2023-12-01 16:15:00",
    type: "Alarm",
    description: "Tampering detected",
  },
  {
    id: "E-2010",
    meterId: "M-0123",
    timestamp: "2023-12-01 17:40:00",
    type: "Reading",
    description: "Regular meter reading",
  },
]

// Then, add state for the advanced filters
export default function DataManagementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: "2023-11-01",
    end: "2023-12-31",
  })
  const [valueRange, setValueRange] = useState<[number, number]>([0, 1000])
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)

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
    setValueRange([0, 1000])
    setDateRange({ start: "2023-11-01", end: "2023-12-31" })
    setSearchTerm("")
  }

  // Function to update value range
  const updateValueRange = (range: [number, number]) => {
    setValueRange(range)
    // Remove any existing value range filters
    setActiveFilters(activeFilters.filter((f) => !f.startsWith("Value:")))
    // Add the new value range filter
    addFilter(`Value: ${range[0]} - ${range[1]} m³`)
  }

  // Function to update date range
  const updateDateRange = (start: string, end: string) => {
    setDateRange({ start, end })
    // Remove any existing date range filters
    setActiveFilters(activeFilters.filter((f) => !f.startsWith("Date:")))
    // Add the new date range filter
    addFilter(`Date: ${start} to ${end}`)
  }

  // Filter the readings based on active filters
  const filteredReadings = readings.filter((reading) => {
    // Apply search term filter
    if (
      searchTerm &&
      !reading.id.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !reading.meterId.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return false
    }

    // Apply value range filter
    if (reading.value < valueRange[0] || reading.value > valueRange[1]) {
      return false
    }

    // Apply date range filter (simplified for demo)
    const readingDate = new Date(reading.timestamp.split(" ")[0])
    const startDate = new Date(dateRange.start)
    const endDate = new Date(dateRange.end)
    if (readingDate < startDate || readingDate > endDate) {
      return false
    }

    return true
  })

  return (
    <>
      <MainNav />
      <div className="flex flex-1">
        <Sidebar className={sidebarOpen ? "" : "hidden"} />
        <main className="flex-1 p-4 md:p-6">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "Data Management", href: "/data-management" }]} />
            <div className="flex items-center">
              <Database className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Data Management</h1>
            </div>
          </div>

          <Tabs defaultValue="readings" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="readings">Meter Readings</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
              <TabsTrigger value="import">Data Import</TabsTrigger>
              <TabsTrigger value="export">Data Export</TabsTrigger>
            </TabsList>

            <TabsContent value="readings" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Meter Readings</CardTitle>
                  <CardDescription>View and manage meter reading data</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full max-w-sm">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search readings..."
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
                            <h4 className="font-medium">Filter Readings</h4>

                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <h5 className="text-sm font-medium">Value Range (m³)</h5>
                                <span className="text-xs text-muted-foreground">
                                  {valueRange[0]} - {valueRange[1]} m³
                                </span>
                              </div>
                              <Slider
                                defaultValue={valueRange}
                                min={0}
                                max={1000}
                                step={10}
                                onValueChange={(value) => updateValueRange(value as [number, number])}
                              />
                            </div>

                            <div className="space-y-2">
                              <h5 className="text-sm font-medium">Date Range</h5>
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

                  <div className="rounded-md border responsive-table-container overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Reading ID</TableHead>
                          <TableHead>Meter ID</TableHead>
                          <TableHead>Timestamp</TableHead>
                          <TableHead>Value (m³)</TableHead>
                          <TableHead>Total Cumulative Consumption (m³)</TableHead>
                          <TableHead>Forward Cumulative Consumption (m³)</TableHead>
                          <TableHead>Reverse Cumulative Consumption (m³)</TableHead>
                          <TableHead>Minimum Flow Rate (m³/h)</TableHead>
                          <TableHead>Maximum Flow Rate (m³/h)</TableHead>
                          <TableHead>Average Consumption (m³/h)</TableHead>
                          <TableHead>Instantaneous Flow Rate (m³/h)</TableHead>
                          <TableHead>Minimum Water Temperature (°C)</TableHead>
                          <TableHead>Maximum Water Temperature (°C)</TableHead>
                          <TableHead>Average Water Temperature (°C)</TableHead>
                          <TableHead>Instantaneous Water Temperature (°C)</TableHead>
                          <TableHead>Minimum Water Pressure (bar)</TableHead>
                          <TableHead>Maximum Water Pressure (bar)</TableHead>
                          <TableHead>Average Water Pressure (bar)</TableHead>
                          <TableHead>Instantaneous Water Pressure (bar)</TableHead>
                          <TableHead>Valve Open Percentage (%)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredReadings.length > 0 ? (
                          filteredReadings.map((reading) => (
                            <TableRow key={reading.id}>
                              <TableCell className="font-medium">{reading.id}</TableCell>
                              <TableCell>
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        variant="link"
                                        className="p-0 h-auto font-normal flex items-center gap-1"
                                        onClick={() =>
                                          (window.location.href = `/meter-management?meterId=${reading.meterId}`)
                                        }
                                      >
                                        <Link className="h-3.5 w-3.5 mr-1" />
                                        {reading.meterId}
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>View meter details</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              </TableCell>
                              <TableCell>{reading.timestamp}</TableCell>
                              <TableCell>{reading.value}</TableCell>
                              <TableCell>{reading.totalConsumption}</TableCell>
                              <TableCell>{reading.forwardConsumption}</TableCell>
                              <TableCell>{reading.reverseConsumption}</TableCell>
                              <TableCell>{reading.minFlowRate}</TableCell>
                              <TableCell>{reading.maxFlowRate}</TableCell>
                              <TableCell>{reading.avgConsumption}</TableCell>
                              <TableCell>{reading.instantFlowRate}</TableCell>
                              <TableCell>{reading.minWaterTemp}</TableCell>
                              <TableCell>{reading.maxWaterTemp}</TableCell>
                              <TableCell>{reading.avgWaterTemp}</TableCell>
                              <TableCell>{reading.instantWaterTemp}</TableCell>
                              <TableCell>{reading.minWaterPressure}</TableCell>
                              <TableCell>{reading.maxWaterPressure}</TableCell>
                              <TableCell>{reading.avgWaterPressure}</TableCell>
                              <TableCell>{reading.instantWaterPressure}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                      className="h-full bg-blue-500"
                                      style={{ width: `${reading.valveOpenPercentage}%` }}
                                    ></div>
                                  </div>
                                  <span>{reading.valveOpenPercentage}%</span>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={20} className="h-24 text-center">
                              No results found.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="events" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Meter Events</CardTitle>
                  <CardDescription>View and manage meter event data</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full max-w-sm">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input type="search" placeholder="Search events..." className="w-full pl-8" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Filter className="mr-2 h-4 w-4" />
                        Filter
                      </Button>
                      <Button variant="outline" size="sm">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Refresh
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-md border responsive-table-container">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Event ID</TableHead>
                          <TableHead>Meter ID</TableHead>
                          <TableHead>Timestamp</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Description</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {events.map((event) => (
                          <TableRow key={event.id}>
                            <TableCell className="font-medium">{event.id}</TableCell>
                            <TableCell>{event.meterId}</TableCell>
                            <TableCell>{event.timestamp}</TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  event.type === "Reading"
                                    ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                                    : event.type === "Alarm"
                                      ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                                      : "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
                                }`}
                              >
                                {event.type}
                              </span>
                            </TableCell>
                            <TableCell>{event.description}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="import" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Data Import</CardTitle>
                  <CardDescription>Import data from external sources</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                      <Upload className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="mt-4 text-lg font-medium">Upload Data Files</h3>
                    <p className="mt-2 text-center text-sm text-muted-foreground">
                      Drag and drop your CSV, Excel, or XML files here, or click to browse
                    </p>
                    <Button className="mt-4">
                      <FileSpreadsheet className="mr-2 h-4 w-4" />
                      Select Files
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="export" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Data Export</CardTitle>
                  <CardDescription>Export data for external use</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">Meter Readings</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">Export meter reading data in various formats</p>
                        <div className="mt-4 flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const headers = [
                                "ReadingID",
                                "MeterID",
                                "Timestamp",
                                "Value",
                                "TotalConsumption",
                                "ForwardConsumption",
                                "ReverseConsumption",
                                "MinFlowRate",
                                "MaxFlowRate",
                                "AvgConsumption",
                                "InstantFlowRate",
                              ]
                              const csvContent = convertToCSV(readings, headers)
                              downloadCSV(csvContent, "meter-readings.csv")
                            }}
                          >
                            CSV
                          </Button>
                          <Button variant="outline" size="sm">
                            Excel
                          </Button>
                          <Button variant="outline" size="sm">
                            PDF
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">Meter Events</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">Export meter event data in various formats</p>
                        <div className="mt-4 flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const headers = ["EventID", "MeterID", "Timestamp", "Type", "Description"]
                              const csvContent = convertToCSV(events, headers)
                              downloadCSV(csvContent, "meter-events.csv")
                            }}
                          >
                            CSV
                          </Button>
                          <Button variant="outline" size="sm">
                            Excel
                          </Button>
                          <Button variant="outline" size="sm">
                            PDF
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">Consumption Reports</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">Export consumption reports in various formats</p>
                        <div className="mt-4 flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              // Generate mock consumption data
                              const consumptionData = readings.map((reading) => ({
                                reportid: `CR-${reading.id.split("-")[1]}`,
                                meterid: reading.meterId,
                                period: `${reading.timestamp.split(" ")[0].substring(0, 7)}`,
                                totalconsumption: reading.totalConsumption,
                                dailyaverage: (reading.totalConsumption / 30).toFixed(2),
                                peakusage: reading.maxFlowRate * 24,
                                cost: (reading.totalConsumption * 0.5).toFixed(2),
                              }))

                              const headers = [
                                "ReportID",
                                "MeterID",
                                "Period",
                                "TotalConsumption",
                                "DailyAverage",
                                "PeakUsage",
                                "Cost",
                              ]
                              const csvContent = convertToCSV(consumptionData, headers)
                              downloadCSV(csvContent, "consumption-reports.csv")
                            }}
                          >
                            CSV
                          </Button>
                          <Button variant="outline" size="sm">
                            Excel
                          </Button>
                          <Button variant="outline" size="sm">
                            PDF
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  )
}

