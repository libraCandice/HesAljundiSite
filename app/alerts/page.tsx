"use client"

import { useState } from "react"
import {
  AlertTriangle,
  RefreshCw,
  Search,
  Plus,
  Bell,
  CheckCircle2,
  AlertOctagon,
  AlertCircle,
  BarChart3,
  Clock,
  Calendar,
  X,
} from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data for alerts
const alerts = [
  {
    id: "ALT-1001",
    meterId: "M-5432",
    type: "Leakage",
    location: "Riyadh",
    timestamp: "2023-12-01 08:30:22",
    severity: "Critical",
    status: "In Progress",
    description: "Significant water leakage detected",
  },
  {
    id: "ALT-1002",
    meterId: "M-2341",
    type: "Battery Low",
    location: "Makkah",
    timestamp: "2023-12-01 09:15:45",
    severity: "Warning",
    status: "Resolved",
    description: "Battery level below 20%",
  },
  {
    id: "ALT-1003",
    meterId: "M-7890",
    type: "Communication",
    location: "Madinah",
    timestamp: "2023-12-01 10:22:18",
    severity: "Warning",
    status: "New",
    description: "Communication lost with meter",
  },
  {
    id: "ALT-1004",
    meterId: "M-3456",
    type: "Tampering",
    location: "Eastern Province",
    timestamp: "2023-12-01 11:05:33",
    severity: "Critical",
    status: "In Progress",
    description: "Physical tampering detected",
  },
  {
    id: "ALT-1005",
    meterId: "M-9012",
    type: "Leakage",
    location: "Riyadh",
    timestamp: "2023-12-01 12:45:10",
    severity: "Critical",
    status: "New",
    description: "Continuous flow detected for 24 hours",
  },
  {
    id: "ALT-1006",
    meterId: "M-6789",
    type: "Valve Failure",
    location: "Tabuk",
    timestamp: "2023-12-01 13:30:55",
    severity: "Warning",
    status: "New",
    description: "Valve not responding to commands",
  },
  {
    id: "ALT-1007",
    meterId: "M-2345",
    type: "High Consumption",
    location: "Hail",
    timestamp: "2023-12-01 14:20:40",
    severity: "Information",
    status: "New",
    description: "Unusual consumption pattern detected",
  },
  {
    id: "ALT-1008",
    meterId: "M-8901",
    type: "Firmware",
    location: "Northern Borders",
    timestamp: "2023-12-01 15:10:25",
    severity: "Information",
    status: "Resolved",
    description: "Firmware update required",
  },
  {
    id: "ALT-1009",
    meterId: "M-4567",
    type: "Pressure",
    location: "Jazan",
    timestamp: "2023-12-01 16:05:12",
    severity: "Warning",
    status: "In Progress",
    description: "Abnormal pressure levels detected",
  },
  {
    id: "ALT-1010",
    meterId: "M-0123",
    type: "Temperature",
    location: "Najran",
    timestamp: "2023-12-01 17:30:08",
    severity: "Information",
    status: "New",
    description: "Temperature outside normal range",
  },
  {
    id: "ALT-1011",
    meterId: "M-1234",
    type: "Leakage",
    location: "Riyadh",
    timestamp: "2023-12-01 18:15:30",
    severity: "Critical",
    status: "New",
    description: "Major leak detected in residential area",
  },
  {
    id: "ALT-1012",
    meterId: "M-5678",
    type: "Battery Low",
    location: "Makkah",
    timestamp: "2023-12-01 19:20:45",
    severity: "Warning",
    status: "New",
    description: "Battery level below 15%",
  },
  {
    id: "ALT-1013",
    meterId: "M-9876",
    type: "Communication",
    location: "Madinah",
    timestamp: "2023-12-01 20:05:10",
    severity: "Warning",
    status: "In Progress",
    description: "Intermittent communication issues",
  },
  {
    id: "ALT-1014",
    meterId: "M-5555",
    type: "Tampering",
    location: "Eastern Province",
    timestamp: "2023-12-01 21:10:22",
    severity: "Critical",
    status: "New",
    description: "Meter case opened without authorization",
  },
  {
    id: "ALT-1015",
    meterId: "M-7777",
    type: "High Consumption",
    location: "Asir",
    timestamp: "2023-12-01 22:30:15",
    severity: "Information",
    status: "Resolved",
    description: "Consumption spike detected and resolved",
  },
]

export default function AlertsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  // Filter alerts based on severity
  const criticalAlerts = alerts.filter((alert) => alert.severity === "Critical")
  const warningAlerts = alerts.filter((alert) => alert.severity === "Warning")
  const infoAlerts = alerts.filter((alert) => alert.severity === "Information")

  // Function to filter alerts based on search term
  const filterAlerts = (alertsToFilter) => {
    if (!searchTerm) return alertsToFilter

    return alertsToFilter.filter(
      (alert) =>
        alert.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.meterId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.description.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }

  // Function to render alert table
  const renderAlertTable = (alertsToDisplay) => (
    <div className="rounded-md border responsive-table-container">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Alert ID</TableHead>
            <TableHead>Meter ID</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Severity</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {alertsToDisplay.length > 0 ? (
            alertsToDisplay.map((alert) => (
              <TableRow key={alert.id}>
                <TableCell className="font-medium">{alert.id}</TableCell>
                <TableCell>{alert.meterId}</TableCell>
                <TableCell>{alert.type}</TableCell>
                <TableCell>{alert.location}</TableCell>
                <TableCell>{alert.timestamp}</TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      alert.severity === "Critical"
                        ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                        : alert.severity === "Warning"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                          : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                    }`}
                  >
                    {alert.severity === "Critical" && <AlertOctagon className="mr-1 h-3 w-3" />}
                    {alert.severity === "Warning" && <AlertTriangle className="mr-1 h-3 w-3" />}
                    {alert.severity === "Information" && <AlertCircle className="mr-1 h-3 w-3" />}
                    {alert.severity}
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      alert.status === "Resolved"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                        : alert.status === "In Progress"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                          : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                    }`}
                  >
                    {alert.status === "Resolved" && <CheckCircle2 className="mr-1 h-3 w-3" />}
                    {alert.status === "In Progress" && <RefreshCw className="mr-1 h-3 w-3" />}
                    {alert.status === "New" && <Bell className="mr-1 h-3 w-3" />}
                    {alert.status}
                  </span>
                </TableCell>
                <TableCell>{alert.description}</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">
                No alerts found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )

  // Function to render search and filter controls
  const renderControls = (placeholder = "Search alerts...") => (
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
        <Select defaultValue="all">
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>
    </div>
  )

  return (
    <>
      <MainNav />
      <div className="flex flex-1">
        <Sidebar className={sidebarOpen ? "" : "hidden"} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "Alerts", href: "/alerts" }]} />
            <div className="flex items-center">
              <AlertTriangle className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Alerts</h1>
            </div>
          </div>

          <Tabs defaultValue="all" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="all">All Alerts</TabsTrigger>
              <TabsTrigger value="critical">Critical</TabsTrigger>
              <TabsTrigger value="warning">Warning</TabsTrigger>
              <TabsTrigger value="info">Information</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>System Alerts</CardTitle>
                      <CardDescription>Monitor and manage system and meter alerts</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Analytics
                      </Button>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Alert
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls()}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{alerts.length}</div>
                        <p className="text-xs text-muted-foreground">Active alerts in the system</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-600">{criticalAlerts.length}</div>
                        <p className="text-xs text-muted-foreground">
                          {Math.round((criticalAlerts.length / alerts.length) * 100)}% of total alerts
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {Math.round((alerts.filter((a) => a.status !== "New").length / alerts.length) * 100)}%
                        </div>
                        <p className="text-xs text-muted-foreground">Alerts being addressed</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                          {Math.round((alerts.filter((a) => a.status === "Resolved").length / alerts.length) * 100)}%
                        </div>
                        <p className="text-xs text-muted-foreground">Alerts successfully resolved</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderAlertTable(filterAlerts(alerts))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="critical" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Critical Alerts</CardTitle>
                      <CardDescription>High priority alerts requiring immediate attention</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button
                        variant="outline"
                        className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border-red-200"
                      >
                        <AlertOctagon className="mr-2 h-4 w-4" />
                        Escalate All
                      </Button>
                      <Button className="bg-red-600 hover:bg-red-700">
                        <Bell className="mr-2 h-4 w-4" />
                        Notify Team
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search critical alerts...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card className="border-red-200 bg-red-50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-red-800">Critical Alerts</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-600">{criticalAlerts.length}</div>
                        <p className="text-xs text-red-700">
                          {Math.round((criticalAlerts.length / alerts.length) * 100)}% of total alerts
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Response Time</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">15 min</div>
                        <p className="text-xs text-muted-foreground">Average response time for critical alerts</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Alert Types</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>Leakage</span>
                            <span className="font-medium">
                              {criticalAlerts.filter((a) => a.type === "Leakage").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Tampering</span>
                            <span className="font-medium">
                              {criticalAlerts.filter((a) => a.type === "Tampering").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Other</span>
                            <span className="font-medium">
                              {criticalAlerts.filter((a) => a.type !== "Leakage" && a.type !== "Tampering").length}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Affected Areas</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          {Array.from(new Set(criticalAlerts.map((a) => a.location))).map((location) => (
                            <div key={location} className="flex items-center justify-between text-xs">
                              <span>{location}</span>
                              <span className="font-medium">
                                {criticalAlerts.filter((a) => a.location === location).length}
                              </span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {renderAlertTable(filterAlerts(criticalAlerts))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="warning" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Warning Alerts</CardTitle>
                      <CardDescription>Potential issues requiring attention</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button
                        variant="outline"
                        className="bg-yellow-50 text-yellow-600 hover:bg-yellow-100 hover:text-yellow-700 border-yellow-200"
                      >
                        <Clock className="mr-2 h-4 w-4" />
                        Snooze All
                      </Button>
                      <Button className="bg-yellow-600 hover:bg-yellow-700">
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Mark Reviewed
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search warning alerts...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card className="border-yellow-200 bg-yellow-50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-yellow-800">Warning Alerts</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">{warningAlerts.length}</div>
                        <p className="text-xs text-yellow-700">
                          {Math.round((warningAlerts.length / alerts.length) * 100)}% of total alerts
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Status</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>New</span>
                            <span className="font-medium">
                              {warningAlerts.filter((a) => a.status === "New").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>In Progress</span>
                            <span className="font-medium">
                              {warningAlerts.filter((a) => a.status === "In Progress").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Resolved</span>
                            <span className="font-medium">
                              {warningAlerts.filter((a) => a.status === "Resolved").length}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Alert Types</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>Battery Low</span>
                            <span className="font-medium">
                              {warningAlerts.filter((a) => a.type === "Battery Low").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Communication</span>
                            <span className="font-medium">
                              {warningAlerts.filter((a) => a.type === "Communication").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Pressure</span>
                            <span className="font-medium">
                              {warningAlerts.filter((a) => a.type === "Pressure").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Other</span>
                            <span className="font-medium">
                              {
                                warningAlerts.filter(
                                  (a) =>
                                    a.type !== "Battery Low" && a.type !== "Communication" && a.type !== "Pressure",
                                ).length
                              }
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Resolution Time</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">~4 hours</div>
                        <p className="text-xs text-muted-foreground">Average time to resolve warning alerts</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderAlertTable(filterAlerts(warningAlerts))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="info" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Information Alerts</CardTitle>
                      <CardDescription>Informational notifications about system events</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <Calendar className="mr-2 h-4 w-4" />
                        View History
                      </Button>
                      <Button>
                        <X className="mr-2 h-4 w-4" />
                        Clear All
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search information alerts...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card className="border-blue-200 bg-blue-50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-blue-800">Information Alerts</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-blue-600">{infoAlerts.length}</div>
                        <p className="text-xs text-blue-700">
                          {Math.round((infoAlerts.length / alerts.length) * 100)}% of total alerts
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Alert Types</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>High Consumption</span>
                            <span className="font-medium">
                              {infoAlerts.filter((a) => a.type === "High Consumption").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Firmware</span>
                            <span className="font-medium">
                              {infoAlerts.filter((a) => a.type === "Firmware").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Temperature</span>
                            <span className="font-medium">
                              {infoAlerts.filter((a) => a.type === "Temperature").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Other</span>
                            <span className="font-medium">
                              {
                                infoAlerts.filter(
                                  (a) =>
                                    a.type !== "High Consumption" && a.type !== "Firmware" && a.type !== "Temperature",
                                ).length
                              }
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Status</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>New</span>
                            <span className="font-medium">{infoAlerts.filter((a) => a.status === "New").length}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>In Progress</span>
                            <span className="font-medium">
                              {infoAlerts.filter((a) => a.status === "In Progress").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Resolved</span>
                            <span className="font-medium">
                              {infoAlerts.filter((a) => a.status === "Resolved").length}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Auto-Resolution</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">60%</div>
                        <p className="text-xs text-muted-foreground">Information alerts that resolve automatically</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderAlertTable(filterAlerts(infoAlerts))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  )
}

