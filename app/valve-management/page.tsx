"use client"

import { useState } from "react"
import {
  Battery,
  Disc,
  Filter,
  Plus,
  RefreshCw,
  Search,
  Settings,
  CheckCircle,
  Wrench,
  Link,
  Link2OffIcon as LinkOff,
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
import { Progress } from "@/components/ui/progress"

// Mock data for valves
const valves = [
  {
    id: "V-5432",
    serialNumber: "SN-12345",
    model: "FlowControl X1",
    installDate: "2022-05-15",
    location: "Riyadh",
    status: "Active",
    lastOperation: "2023-03-15",
    batteryLevel: 85,
    type: "Gate Valve",
    size: "4 inch",
    manufactureDate: "2021-12-10",
    brand: "FlowMaster",
    openPercent: 100,
    meterIdBind: "M-5432",
  },
  {
    id: "V-2341",
    serialNumber: "SN-67890",
    model: "FlowControl X2",
    installDate: "2022-06-22",
    location: "Makkah",
    status: "Active",
    lastOperation: "2023-04-10",
    batteryLevel: 92,
    type: "Ball Valve",
    size: "2 inch",
    manufactureDate: "2022-01-15",
    brand: "AquaControl",
    openPercent: 75,
    meterIdBind: "M-2341",
  },
  {
    id: "V-7890",
    serialNumber: "SN-24680",
    model: "PressureValve Pro",
    installDate: "2022-07-10",
    location: "Madinah",
    status: "Active",
    lastOperation: "2023-03-28",
    batteryLevel: 78,
    type: "Butterfly Valve",
    size: "6 inch",
    manufactureDate: "2021-11-05",
    brand: "FlowMaster",
    openPercent: 50,
    meterIdBind: "M-7890",
  },
  {
    id: "V-3456",
    serialNumber: "SN-13579",
    model: "FlowControl X1",
    installDate: "2022-08-05",
    location: "Eastern Province",
    status: "Inactive",
    lastOperation: "2022-12-05",
    batteryLevel: 15,
    type: "Gate Valve",
    size: "3 inch",
    manufactureDate: "2021-10-20",
    brand: "HydroTech",
    openPercent: 0,
    meterIdBind: "M-3456",
  },
  {
    id: "V-9012",
    serialNumber: "SN-97531",
    model: "PressureValve Pro",
    installDate: "2022-09-18",
    location: "Asir",
    status: "Active",
    lastOperation: "2023-04-02",
    batteryLevel: 65,
    type: "Check Valve",
    size: "2 inch",
    manufactureDate: "2022-02-28",
    brand: "AquaControl",
    openPercent: 100,
    meterIdBind: "M-9012",
  },
  {
    id: "V-6789",
    serialNumber: "SN-86420",
    model: "FlowSense 3000",
    installDate: "2022-10-30",
    location: "Tabuk",
    status: "Maintenance",
    lastOperation: "2023-01-15",
    batteryLevel: 42,
    type: "Pressure Relief Valve",
    size: "4 inch",
    manufactureDate: "2022-03-15",
    brand: "FlowMaster",
    openPercent: 25,
    meterIdBind: null,
  },
  {
    id: "V-2345",
    serialNumber: "SN-75319",
    model: "FlowControl X2",
    installDate: "2022-11-12",
    location: "Hail",
    status: "Active",
    lastOperation: "2023-04-05",
    batteryLevel: 88,
    type: "Ball Valve",
    size: "3 inch",
    manufactureDate: "2022-04-10",
    brand: "HydroTech",
    openPercent: 75,
    meterIdBind: "M-2345",
  },
  {
    id: "V-8901",
    serialNumber: "SN-24680",
    model: "FlowSense 3000",
    installDate: "2022-12-05",
    location: "Northern Borders",
    status: "Active",
    lastOperation: "2023-03-20",
    batteryLevel: 72,
    type: "Butterfly Valve",
    size: "8 inch",
    manufactureDate: "2022-05-22",
    brand: "FlowMaster",
    openPercent: 50,
    meterIdBind: "M-8901",
  },
  {
    id: "V-4567",
    serialNumber: "SN-36925",
    model: "FlowControl X1",
    installDate: "2023-01-20",
    location: "Jazan",
    status: "Inactive",
    lastOperation: "2023-02-10",
    batteryLevel: 23,
    type: "Gate Valve",
    size: "6 inch",
    manufactureDate: "2022-06-18",
    brand: "AquaControl",
    openPercent: 0,
    meterIdBind: null,
  },
  {
    id: "V-0123",
    serialNumber: "SN-14703",
    model: "PressureValve Pro",
    installDate: "2023-02-15",
    location: "Najran",
    status: "Active",
    lastOperation: "2023-04-01",
    batteryLevel: 81,
    type: "Check Valve",
    size: "2 inch",
    manufactureDate: "2022-07-30",
    brand: "HydroTech",
    openPercent: 100,
    meterIdBind: "M-0123",
  },
  {
    id: "V-1234",
    serialNumber: "SN-56789",
    model: "FlowControl X1",
    installDate: "2023-03-10",
    location: "Riyadh",
    status: "Inactive",
    lastOperation: "2023-03-15",
    batteryLevel: 18,
    type: "Gate Valve",
    size: "4 inch",
    manufactureDate: "2022-08-15",
    brand: "FlowMaster",
    openPercent: 0,
    meterIdBind: null,
  },
  {
    id: "V-5678",
    serialNumber: "SN-98765",
    model: "PressureValve Pro",
    installDate: "2023-04-05",
    location: "Makkah",
    status: "Maintenance",
    lastOperation: "2023-04-10",
    batteryLevel: 45,
    type: "Pressure Relief Valve",
    size: "3 inch",
    manufactureDate: "2022-09-05",
    brand: "AquaControl",
    openPercent: 25,
    meterIdBind: "M-5678",
  },
]

export default function ValveManagementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const router = useRouter()

  const searchParams = useSearchParams()
  const highlightedValveId = searchParams.get("valveId")

  // Filter valves based on status
  const activeValves = valves.filter((valve) => valve.status === "Active")
  const inactiveValves = valves.filter((valve) => valve.status === "Inactive")
  const maintenanceValves = valves.filter((valve) => valve.status === "Maintenance")

  // Function to navigate to meter details
  const navigateToMeter = (meterId) => {
    if (meterId) {
      router.push(`/meter-management?meterId=${meterId}`)
    }
  }

  // Function to render valve table
  const renderValveTable = (valvesToDisplay) => (
    <div className="rounded-md border responsive-table-container overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Valve ID</TableHead>
            <TableHead>Serial Number</TableHead>
            <TableHead>Model</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Manufacture Date</TableHead>
            <TableHead>Install Date</TableHead>
            <TableHead>Brand</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last Operation</TableHead>
            <TableHead>Battery</TableHead>
            <TableHead>Open Percent</TableHead>
            <TableHead>Meter ID Bind</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {valvesToDisplay.length > 0 ? (
            valvesToDisplay.map((valve) => (
              <TableRow key={valve.id}>
                <TableCell className="font-medium">{valve.id}</TableCell>
                <TableCell>{valve.serialNumber}</TableCell>
                <TableCell>{valve.model}</TableCell>
                <TableCell>{valve.type}</TableCell>
                <TableCell>{valve.size}</TableCell>
                <TableCell>{valve.manufactureDate}</TableCell>
                <TableCell>{valve.installDate}</TableCell>
                <TableCell>{valve.brand}</TableCell>
                <TableCell>{valve.location}</TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      valve.status === "Active"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                        : valve.status === "Inactive"
                          ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                          : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                    }`}
                  >
                    {valve.status}
                  </span>
                </TableCell>
                <TableCell>{valve.lastOperation}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Battery
                      className={`h-4 w-4 ${
                        valve.batteryLevel > 70
                          ? "text-green-600"
                          : valve.batteryLevel > 30
                            ? "text-yellow-600"
                            : "text-red-600"
                      }`}
                    />
                    <span>{valve.batteryLevel}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress
                      value={valve.openPercent}
                      className="h-2 w-16"
                      indicatorClassName={
                        valve.openPercent === 0
                          ? "bg-red-500"
                          : valve.openPercent === 25
                            ? "bg-orange-500"
                            : valve.openPercent === 50
                              ? "bg-yellow-500"
                              : valve.openPercent === 75
                                ? "bg-blue-500"
                                : "bg-green-500"
                      }
                    />
                    <span className="text-xs">{valve.openPercent}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  {valve.meterIdBind ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex items-center gap-1 text-blue-600 hover:bg-transparent"
                      onClick={() => navigateToMeter(valve.meterIdBind)}
                    >
                      <Link className="h-3.5 w-3.5" />
                      {valve.meterIdBind}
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
              <TableCell colSpan={15} className="h-24 text-center">
                No valves found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )

  // Function to render search and filter controls
  const renderControls = (placeholder = "Search valves...") => (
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
  )

  // Function to filter valves based on search term
  const filterValves = (valvesToFilter) => {
    // If there's a highlighted valve ID from URL, prioritize showing it
    if (highlightedValveId) {
      const highlightedValve = valvesToFilter.find((valve) => valve.id === highlightedValveId)
      if (highlightedValve) {
        return [highlightedValve]
      }
    }

    if (!searchTerm) return valvesToFilter

    return valvesToFilter.filter(
      (valve) =>
        valve.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        valve.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        valve.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        valve.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        valve.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        valve.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        valve.size.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (valve.meterIdBind && valve.meterIdBind.toLowerCase().includes(searchTerm.toLowerCase())),
    )
  }

  return (
    <>
      <MainNav />
      <div className="flex flex-1">
        <Sidebar className={sidebarOpen ? "" : "hidden"} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "Valve Management", href: "/valve-management" }]} />
            <div className="flex items-center">
              <Disc className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Valve Management</h1>
            </div>
          </div>

          <Tabs defaultValue="all" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="all">All Valves ({valves.length})</TabsTrigger>
              <TabsTrigger value="active">Active ({activeValves.length})</TabsTrigger>
              <TabsTrigger value="inactive">Inactive ({inactiveValves.length})</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance ({maintenanceValves.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Water Valves</CardTitle>
                      <CardDescription>Manage all water valves in the system</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Valve
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls()}
                  {renderValveTable(filterValves(valves))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="active" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Active Valves</CardTitle>
                      <CardDescription>Manage active water valves in the system</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Valve
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search active valves...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Active Valves</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{activeValves.length}</div>
                        <p className="text-xs text-muted-foreground">
                          {Math.round((activeValves.length / valves.length) * 100)}% of total valves
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Average Battery Level</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {Math.round(
                            activeValves.reduce((sum, valve) => sum + valve.batteryLevel, 0) / activeValves.length,
                          )}
                          %
                        </div>
                        <p className="text-xs text-muted-foreground">Across all active valves</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Valve Types</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {new Set(activeValves.map((valve) => valve.type)).size}
                        </div>
                        <p className="text-xs text-muted-foreground">Different types of active valves</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Newest Installation</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {activeValves.sort(
                            (a, b) => new Date(b.installDate).getTime() - new Date(a.installDate).getTime(),
                          )[0]?.installDate || "N/A"}
                        </div>
                        <p className="text-xs text-muted-foreground">Most recent active valve</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderValveTable(filterValves(activeValves))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inactive" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Inactive Valves</CardTitle>
                      <CardDescription>Manage inactive water valves in the system</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Reactivate Selected
                      </Button>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Valve
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search inactive valves...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Inactive Valves</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{inactiveValves.length}</div>
                        <p className="text-xs text-muted-foreground">
                          {Math.round((inactiveValves.length / valves.length) * 100)}% of total valves
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Average Battery Level</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                          {Math.round(
                            inactiveValves.reduce((sum, valve) => sum + valve.batteryLevel, 0) / inactiveValves.length,
                          )}
                          %
                        </div>
                        <p className="text-xs text-muted-foreground">Low battery is a common cause of inactivity</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Last Operation</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {inactiveValves.length > 0 ? inactiveValves[0].lastOperation : "N/A"}
                        </div>
                        <p className="text-xs text-muted-foreground">Most recent operation date</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Inactive Since</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{inactiveValves.length > 0 ? "~30 days" : "N/A"}</div>
                        <p className="text-xs text-muted-foreground">Average inactive period</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderValveTable(filterValves(inactiveValves))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="maintenance" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Valves in Maintenance</CardTitle>
                      <CardDescription>Manage valves currently in maintenance</CardDescription>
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
                  {renderControls("Search maintenance valves...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">In Maintenance</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{maintenanceValves.length}</div>
                        <p className="text-xs text-muted-foreground">
                          {Math.round((maintenanceValves.length / valves.length) * 100)}% of total valves
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Scheduled Work Orders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{maintenanceValves.length}</div>
                        <p className="text-xs text-muted-foreground">Active maintenance work orders</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Average Age</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">1.5 years</div>
                        <p className="text-xs text-muted-foreground">Average age of valves in maintenance</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Estimated Completion</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">5 days</div>
                        <p className="text-xs text-muted-foreground">Average time to complete maintenance</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderValveTable(filterValves(maintenanceValves))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  )
}

