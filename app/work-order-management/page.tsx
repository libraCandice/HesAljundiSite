"use client"

import { useState } from "react"
import {
  ClipboardList,
  Plus,
  RefreshCw,
  Search,
  User,
  Wrench,
  CheckCircle,
  Clock,
  X,
  MapPin,
  BarChart3,
  FileText,
  Link,
} from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Enhanced mock data for work orders
const workOrders = [
  {
    id: "WO-1001",
    type: "Installation",
    meterId: "M-5432",
    location: "Riyadh",
    assignedTo: "Ahmed K.",
    status: "Completed",
    priority: "High",
    createdAt: "2023-11-28",
    scheduledFor: "2023-12-01",
    completedAt: "2023-12-01",
  },
  {
    id: "WO-1002",
    type: "Replacement",
    meterId: "M-2341",
    location: "Makkah",
    assignedTo: "Mohammed A.",
    status: "In Progress",
    priority: "Medium",
    createdAt: "2023-11-29",
    scheduledFor: "2023-12-02",
    completedAt: null,
  },
  {
    id: "WO-1003",
    type: "Maintenance",
    meterId: "M-7890",
    location: "Madinah",
    assignedTo: "Khalid S.",
    status: "Pending",
    priority: "Low",
    createdAt: "2023-11-30",
    scheduledFor: "2023-12-03",
    completedAt: null,
  },
  {
    id: "WO-1004",
    type: "Inspection",
    meterId: "M-3456",
    location: "Eastern Province",
    assignedTo: "Fahad M.",
    status: "Completed",
    priority: "Medium",
    createdAt: "2023-11-28",
    scheduledFor: "2023-12-01",
    completedAt: "2023-12-01",
  },
  {
    id: "WO-1005",
    type: "Replacement",
    meterId: "M-9012",
    location: "Asir",
    assignedTo: "Ali H.",
    status: "Cancelled",
    priority: "High",
    createdAt: "2023-11-29",
    scheduledFor: "2023-12-02",
    completedAt: null,
  },
  {
    id: "WO-1006",
    type: "Installation",
    meterId: "M-6789",
    location: "Tabuk",
    assignedTo: "Omar J.",
    status: "In Progress",
    priority: "High",
    createdAt: "2023-11-30",
    scheduledFor: "2023-12-03",
    completedAt: null,
  },
  {
    id: "WO-1007",
    type: "Maintenance",
    meterId: "M-2345",
    location: "Hail",
    assignedTo: "Saad T.",
    status: "Pending",
    priority: "Medium",
    createdAt: "2023-12-01",
    scheduledFor: "2023-12-04",
    completedAt: null,
  },
  {
    id: "WO-1008",
    type: "Inspection",
    meterId: "M-8901",
    location: "Northern Borders",
    assignedTo: "Nasser R.",
    status: "Completed",
    priority: "Low",
    createdAt: "2023-11-28",
    scheduledFor: "2023-12-01",
    completedAt: "2023-12-01",
  },
  {
    id: "WO-1009",
    type: "Replacement",
    meterId: "M-4567",
    location: "Jazan",
    assignedTo: "Abdullah W.",
    status: "In Progress",
    priority: "High",
    createdAt: "2023-11-29",
    scheduledFor: "2023-12-02",
    completedAt: null,
  },
  {
    id: "WO-1010",
    type: "Installation",
    meterId: "M-0123",
    location: "Najran",
    assignedTo: "Ibrahim Q.",
    status: "Pending",
    priority: "Medium",
    createdAt: "2023-11-30",
    scheduledFor: "2023-12-03",
    completedAt: null,
  },
  {
    id: "WO-1011",
    type: "Maintenance",
    meterId: "M-1234",
    location: "Riyadh",
    assignedTo: "Youssef A.",
    status: "Pending",
    priority: "High",
    createdAt: "2023-12-01",
    scheduledFor: "2023-12-04",
    completedAt: null,
  },
  {
    id: "WO-1012",
    type: "Inspection",
    meterId: "M-5678",
    location: "Makkah",
    assignedTo: "Hassan M.",
    status: "Completed",
    priority: "Medium",
    createdAt: "2023-11-28",
    scheduledFor: "2023-12-01",
    completedAt: "2023-12-01",
  },
  {
    id: "WO-1013",
    type: "Replacement",
    meterId: "M-9876",
    location: "Madinah",
    assignedTo: "Faisal K.",
    status: "Cancelled",
    priority: "Low",
    createdAt: "2023-11-29",
    scheduledFor: "2023-12-02",
    completedAt: null,
  },
  {
    id: "WO-1014",
    type: "Installation",
    meterId: "M-5555",
    location: "Eastern Province",
    assignedTo: "Majid S.",
    status: "In Progress",
    priority: "High",
    createdAt: "2023-11-30",
    scheduledFor: "2023-12-03",
    completedAt: null,
  },
  {
    id: "WO-1015",
    type: "Maintenance",
    meterId: "M-7777",
    location: "Asir",
    assignedTo: "Tariq N.",
    status: "Completed",
    priority: "Medium",
    createdAt: "2023-12-01",
    scheduledFor: "2023-12-04",
    completedAt: "2023-12-04",
  },
  {
    id: "WO-1016",
    type: "Replacement",
    meterId: "M-1111",
    location: "Riyadh",
    assignedTo: "Zaid Q.",
    status: "Replacement",
    priority: "High",
    createdAt: "2023-12-02",
    scheduledFor: "2023-12-06",
    completedAt: null,
  },
  {
    id: "WO-1017",
    type: "Replacement",
    meterId: "M-3333",
    location: "Jeddah",
    assignedTo: "Rami L.",
    status: "Replacement",
    priority: "Medium",
    createdAt: "2023-12-03",
    scheduledFor: "2023-12-07",
    completedAt: null,
  },
]

export default function WorkOrderManagementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  // Filter work orders based on status
  const pendingWorkOrders = workOrders.filter((order) => order.status === "Pending")
  const inProgressWorkOrders = workOrders.filter((order) => order.status === "In Progress")
  const completedWorkOrders = workOrders.filter((order) => order.status === "Completed")
  const cancelledWorkOrders = workOrders.filter((order) => order.status === "Cancelled")
  const replacementWorkOrders = workOrders.filter((order) => order.status === "Replacement")

  // Function to filter work orders based on search term
  const filterWorkOrders = (ordersToFilter) => {
    if (!searchTerm) return ordersToFilter

    return ordersToFilter.filter(
      (order) =>
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.meterId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }

  // Function to render work order table
  const renderWorkOrderTable = (ordersToDisplay) => (
    <div className="rounded-md border responsive-table-container">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Work Order ID</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Meter ID</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Scheduled For</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ordersToDisplay.length > 0 ? (
            ordersToDisplay.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {order.type === "Installation" && <Plus className="h-4 w-4 text-blue-600" />}
                    {order.type === "Replacement" && <RefreshCw className="h-4 w-4 text-purple-600" />}
                    {order.type === "Maintenance" && <Wrench className="h-4 w-4 text-amber-600" />}
                    {order.type === "Inspection" && <Search className="h-4 w-4 text-green-600" />}
                    {order.type}
                  </div>
                </TableCell>
                <TableCell>
                  <Button
                    variant="link"
                    className="p-0 h-auto font-normal flex items-center gap-1 hover:bg-transparent hover:no-underline"
                    onClick={() => (window.location.href = `/meter-management?meterId=${order.meterId}`)}
                  >
                    <Link className="h-3.5 w-3.5 mr-1" />
                    {order.meterId}
                  </Button>
                </TableCell>
                <TableCell>{order.location}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    {order.assignedTo}
                  </div>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      order.status === "Completed"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                        : order.status === "In Progress"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                          : order.status === "Pending"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                            : order.status === "Replacement"
                              ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
                              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                    }`}
                  >
                    {order.status}
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      order.priority === "High"
                        ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                        : order.priority === "Medium"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                          : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                    }`}
                  >
                    {order.priority}
                  </span>
                </TableCell>
                <TableCell>{order.scheduledFor}</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">
                No work orders found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )

  // Function to render search and filter controls
  const renderControls = (placeholder = "Search work orders...") => (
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
            <SelectValue placeholder="Filter by priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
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
            <Breadcrumb items={[{ title: "Work Order Management", href: "/work-order-management" }]} />
            <div className="flex items-center">
              <ClipboardList className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Work Order Management</h1>
            </div>
          </div>

          <Tabs defaultValue="all" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="all">All Work Orders</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="in-progress">In Progress</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
              <TabsTrigger value="replacement">Replacement</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Work Orders</CardTitle>
                      <CardDescription>Manage installation, maintenance, and replacement work orders</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Create Work Order
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls()}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Work Orders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{workOrders.length}</div>
                        <p className="text-xs text-muted-foreground">Active work orders in the system</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                          {Math.round((completedWorkOrders.length / workOrders.length) * 100)}%
                        </div>
                        <p className="text-xs text-muted-foreground">Work orders successfully completed</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Technicians</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {new Set(workOrders.map((order) => order.assignedTo)).size}
                        </div>
                        <p className="text-xs text-muted-foreground">Active field technicians</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Average Completion</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">1.2 days</div>
                        <p className="text-xs text-muted-foreground">Average time to complete work orders</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderWorkOrderTable(filterWorkOrders(workOrders))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Pending Work Orders</CardTitle>
                      <CardDescription>Work orders waiting to be started</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <Clock className="mr-2 h-4 w-4" />
                        Reschedule
                      </Button>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Work Order
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search pending work orders...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card className="border-yellow-200 bg-yellow-50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-yellow-800">Pending Orders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">{pendingWorkOrders.length}</div>
                        <p className="text-xs text-yellow-700">
                          {Math.round((pendingWorkOrders.length / workOrders.length) * 100)}% of total work orders
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Upcoming Schedule</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          {pendingWorkOrders
                            .sort((a, b) => new Date(a.scheduledFor) - new Date(b.scheduledFor))
                            .slice(0, 3)
                            .map((order) => (
                              <div key={order.id} className="flex items-center justify-between text-xs">
                                <span>{order.id}</span>
                                <span className="font-medium">{order.scheduledFor}</span>
                              </div>
                            ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Order Types</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>Installation</span>
                            <span className="font-medium">
                              {pendingWorkOrders.filter((o) => o.type === "Installation").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Maintenance</span>
                            <span className="font-medium">
                              {pendingWorkOrders.filter((o) => o.type === "Maintenance").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Replacement</span>
                            <span className="font-medium">
                              {pendingWorkOrders.filter((o) => o.type === "Replacement").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Inspection</span>
                            <span className="font-medium">
                              {pendingWorkOrders.filter((o) => o.type === "Inspection").length}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Priority Levels</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1">
                              <span className="h-2 w-2 rounded-full bg-red-500"></span>
                              High
                            </span>
                            <span className="font-medium">
                              {pendingWorkOrders.filter((o) => o.priority === "High").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1">
                              <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                              Medium
                            </span>
                            <span className="font-medium">
                              {pendingWorkOrders.filter((o) => o.priority === "Medium").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1">
                              <span className="h-2 w-2 rounded-full bg-green-500"></span>
                              Low
                            </span>
                            <span className="font-medium">
                              {pendingWorkOrders.filter((o) => o.priority === "Low").length}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {renderWorkOrderTable(filterWorkOrders(pendingWorkOrders))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="in-progress" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>In Progress Work Orders</CardTitle>
                      <CardDescription>Work orders currently being executed</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <MapPin className="mr-2 h-4 w-4" />
                        View Map
                      </Button>
                      <Button>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Mark Completed
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search in-progress work orders...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card className="border-blue-200 bg-blue-50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-blue-600">{inProgressWorkOrders.length}</div>
                        <p className="text-xs text-blue-700">
                          {Math.round((inProgressWorkOrders.length / workOrders.length) * 100)}% of total work orders
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Average Progress</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="text-2xl font-bold">65%</div>
                        <Progress value={65} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          Estimated completion across all in-progress orders
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Technician Workload</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          {Array.from(new Set(inProgressWorkOrders.map((o) => o.assignedTo)))
                            .slice(0, 4)
                            .map((tech) => (
                              <div key={tech} className="flex items-center justify-between text-xs">
                                <span>{tech}</span>
                                <span className="font-medium">
                                  {inProgressWorkOrders.filter((o) => o.assignedTo === tech).length} orders
                                </span>
                              </div>
                            ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Expected Completion</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">~1 day</div>
                        <p className="text-xs text-muted-foreground">Average time to complete in-progress orders</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderWorkOrderTable(filterWorkOrders(inProgressWorkOrders))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Completed Work Orders</CardTitle>
                      <CardDescription>Successfully completed work orders</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <FileText className="mr-2 h-4 w-4" />
                        Export Report
                      </Button>
                      <Button>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        View Analytics
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search completed work orders...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card className="border-green-200 bg-green-50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-green-800">Completed Orders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-600">{completedWorkOrders.length}</div>
                        <p className="text-xs text-green-700">
                          {Math.round((completedWorkOrders.length / workOrders.length) * 100)}% of total work orders
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Completion Time</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">1.2 days</div>
                        <p className="text-xs text-muted-foreground">Average time from creation to completion</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Order Types</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>Installation</span>
                            <span className="font-medium">
                              {completedWorkOrders.filter((o) => o.type === "Installation").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Maintenance</span>
                            <span className="font-medium">
                              {completedWorkOrders.filter((o) => o.type === "Maintenance").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Replacement</span>
                            <span className="font-medium">
                              {completedWorkOrders.filter((o) => o.type === "Replacement").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Inspection</span>
                            <span className="font-medium">
                              {completedWorkOrders.filter((o) => o.type === "Inspection").length}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Top Performers</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          {Array.from(new Set(completedWorkOrders.map((o) => o.assignedTo)))
                            .map((tech) => ({
                              name: tech,
                              count: completedWorkOrders.filter((o) => o.assignedTo === tech).length,
                            }))
                            .sort((a, b) => b.count - a.count)
                            .slice(0, 4)
                            .map((tech) => (
                              <div key={tech.name} className="flex items-center justify-between text-xs">
                                <span>{tech.name}</span>
                                <span className="font-medium">{tech.count} orders</span>
                              </div>
                            ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {renderWorkOrderTable(filterWorkOrders(completedWorkOrders))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="cancelled" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Cancelled Work Orders</CardTitle>
                      <CardDescription>Work orders that were cancelled</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Reactivate
                      </Button>
                      <Button>
                        <X className="mr-2 h-4 w-4" />
                        Clear History
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search cancelled work orders...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card className="border-red-200 bg-red-50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-red-800">Cancelled Orders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-600">{cancelledWorkOrders.length}</div>
                        <p className="text-xs text-red-700">
                          {Math.round((cancelledWorkOrders.length / workOrders.length) * 100)}% of total work orders
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Cancellation Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                          {Math.round((cancelledWorkOrders.length / workOrders.length) * 100)}%
                        </div>
                        <p className="text-xs text-muted-foreground">Overall work order cancellation rate</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Cancellation Reasons</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>Customer request</span>
                            <span className="font-medium">40%</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Scheduling conflict</span>
                            <span className="font-medium">30%</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Equipment unavailable</span>
                            <span className="font-medium">20%</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Other</span>
                            <span className="font-medium">10%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Reactivation Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">15%</div>
                        <p className="text-xs text-muted-foreground">Cancelled orders that were later reactivated</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderWorkOrderTable(filterWorkOrders(cancelledWorkOrders))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="replacement" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Replacement Work Orders</CardTitle>
                      <CardDescription>Work orders for meter replacements</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Update Status
                      </Button>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Replacement Order
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search replacement work orders...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card className="border-purple-200 bg-purple-50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-purple-800">Replacement Orders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-purple-600">{replacementWorkOrders.length}</div>
                        <p className="text-xs text-purple-700">
                          {Math.round((replacementWorkOrders.length / workOrders.length) * 100)}% of total work orders
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Expected Completion</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">2.1 days</div>
                        <p className="text-xs text-muted-foreground">Average time to complete replacement orders</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Priority Levels</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1">
                              <span className="h-2 w-2 rounded-full bg-red-500"></span>
                              High
                            </span>
                            <span className="font-medium">
                              {replacementWorkOrders.filter((o) => o.priority === "High").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1">
                              <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                              Medium
                            </span>
                            <span className="font-medium">
                              {replacementWorkOrders.filter((o) => o.priority === "Medium").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1">
                              <span className="h-2 w-2 rounded-full bg-green-500"></span>
                              Low
                            </span>
                            <span className="font-medium">
                              {replacementWorkOrders.filter((o) => o.priority === "Low").length}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Top Locations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          {Array.from(new Set(replacementWorkOrders.map((o) => o.location)))
                            .map((location) => ({
                              name: location,
                              count: replacementWorkOrders.filter((o) => o.location === location).length,
                            }))
                            .sort((a, b) => b.count - a.count)
                            .slice(0, 3)
                            .map((location) => (
                              <div key={location.name} className="flex items-center justify-between text-xs">
                                <span>{location.name}</span>
                                <span className="font-medium">{location.count} orders</span>
                              </div>
                            ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {renderWorkOrderTable(filterWorkOrders(replacementWorkOrders))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  )
}

