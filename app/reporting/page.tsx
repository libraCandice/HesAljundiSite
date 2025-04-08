"use client"

import { useState } from "react"
import {
  BarChart3,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  Save,
  Droplets,
  AlertTriangle,
  Activity,
  Clock,
  Plus,
  Search,
  Settings,
  Share2,
  Play,
} from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Chart, ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

// Mock data for consumption reports
const consumptionData = [
  { region: "Riyadh", residential: 245632, commercial: 156890, industrial: 98750, total: 501272 },
  { region: "Makkah", residential: 198450, commercial: 134560, industrial: 76540, total: 409550 },
  { region: "Madinah", residential: 124560, commercial: 87650, industrial: 45670, total: 257880 },
  { region: "Eastern Province", residential: 178900, commercial: 123450, industrial: 87650, total: 390000 },
  { region: "Asir", residential: 98760, commercial: 67890, industrial: 34560, total: 201210 },
  { region: "Tabuk", residential: 67890, commercial: 45670, industrial: 23450, total: 137010 },
  { region: "Hail", residential: 45670, commercial: 34560, industrial: 12340, total: 92570 },
  { region: "Northern Borders", residential: 34560, commercial: 23450, industrial: 9870, total: 67880 },
]

// Mock data for performance metrics
const performanceData = [
  { metric: "System Uptime", current: 99.8, previous: 99.7, unit: "%", trend: "up" },
  { metric: "Response Time", current: 245, previous: 278, unit: "ms", trend: "up" },
  { metric: "Data Throughput", current: 1.8, previous: 1.56, unit: "TB", trend: "up" },
  { metric: "Error Rate", current: 0.05, previous: 0.07, unit: "%", trend: "up" },
  { metric: "Battery Efficiency", current: 92, previous: 89, unit: "%", trend: "up" },
  { metric: "Network Reliability", current: 99.5, previous: 99.3, unit: "%", trend: "up" },
  { metric: "Processing Speed", current: 1.2, previous: 1.4, unit: "s", trend: "up" },
  { metric: "Storage Utilization", current: 34, previous: 31, unit: "%", trend: "down" },
]

// Mock data for alert reports
const alertReportData = [
  { category: "Leakage", count: 42, percentResolved: 78, avgResponseTime: 35, trend: "down" },
  { category: "Battery Low", count: 35, percentResolved: 92, avgResponseTime: 120, trend: "down" },
  { category: "Communication", count: 28, percentResolved: 85, avgResponseTime: 45, trend: "up" },
  { category: "Tampering", count: 15, percentResolved: 93, avgResponseTime: 25, trend: "down" },
  { category: "Pressure", count: 12, percentResolved: 83, avgResponseTime: 60, trend: "up" },
  { category: "High Consumption", count: 10, percentResolved: 90, avgResponseTime: 180, trend: "down" },
  { category: "Temperature", count: 8, percentResolved: 88, avgResponseTime: 90, trend: "neutral" },
  { category: "Firmware", count: 5, percentResolved: 100, avgResponseTime: 240, trend: "neutral" },
]

// Mock data for saved custom reports
const customReports = [
  {
    id: "CR-001",
    name: "Monthly Consumption by Region",
    type: "Consumption",
    createdBy: "Admin",
    createdAt: "2023-11-15",
    lastRun: "2023-12-01",
    scheduled: true,
  },
  {
    id: "CR-002",
    name: "System Performance Trends",
    type: "Performance",
    createdBy: "Admin",
    createdAt: "2023-11-20",
    lastRun: "2023-12-01",
    scheduled: true,
  },
  {
    id: "CR-003",
    name: "Critical Alert Analysis",
    type: "Alerts",
    createdBy: "Admin",
    createdAt: "2023-11-25",
    lastRun: "2023-12-01",
    scheduled: false,
  },
  {
    id: "CR-004",
    name: "Residential vs Commercial Usage",
    type: "Consumption",
    createdBy: "Admin",
    createdAt: "2023-11-28",
    lastRun: "2023-12-01",
    scheduled: false,
  },
  {
    id: "CR-005",
    name: "Network Reliability Report",
    type: "Performance",
    createdBy: "Admin",
    createdAt: "2023-11-30",
    lastRun: "2023-12-01",
    scheduled: true,
  },
]

// Chart data for consumption trends
const consumptionTrendData = [
  { month: "Jan", residential: 245632, commercial: 156890, industrial: 98750 },
  { month: "Feb", residential: 238450, commercial: 152560, industrial: 95540 },
  { month: "Mar", residential: 254560, commercial: 167650, industrial: 105670 },
  { month: "Apr", residential: 268900, commercial: 173450, industrial: 107650 },
  { month: "May", residential: 278760, commercial: 177890, industrial: 114560 },
  { month: "Jun", residential: 297890, commercial: 185670, industrial: 123450 },
  { month: "Jul", residential: 315670, commercial: 194560, industrial: 132340 },
  { month: "Aug", residential: 324560, commercial: 203450, industrial: 139870 },
  { month: "Sep", residential: 312450, commercial: 198760, industrial: 134560 },
  { month: "Oct", residential: 298760, commercial: 187650, industrial: 124560 },
  { month: "Nov", residential: 278900, commercial: 176540, industrial: 112340 },
  { month: "Dec", residential: 265670, commercial: 168970, industrial: 104560 },
]

// Chart data for consumption distribution
const consumptionDistributionData = [
  { name: "Residential", value: 2450000, fill: "#0ea5e9" },
  { name: "Commercial", value: 1650000, fill: "#f97316" },
  { name: "Industrial", value: 900000, fill: "#8b5cf6" },
]

// Chart data for performance trends
const performanceTrendData = [
  { month: "Jan", uptime: 99.7, responseTime: 278, errorRate: 0.07 },
  { month: "Feb", uptime: 99.7, responseTime: 275, errorRate: 0.07 },
  { month: "Mar", uptime: 99.8, responseTime: 270, errorRate: 0.06 },
  { month: "Apr", uptime: 99.8, responseTime: 265, errorRate: 0.06 },
  { month: "May", uptime: 99.8, responseTime: 260, errorRate: 0.06 },
  { month: "Jun", uptime: 99.8, responseTime: 255, errorRate: 0.06 },
  { month: "Jul", uptime: 99.8, responseTime: 250, errorRate: 0.05 },
  { month: "Aug", uptime: 99.8, responseTime: 248, errorRate: 0.05 },
  { month: "Sep", uptime: 99.8, responseTime: 246, errorRate: 0.05 },
  { month: "Oct", uptime: 99.8, responseTime: 245, errorRate: 0.05 },
  { month: "Nov", uptime: 99.8, responseTime: 245, errorRate: 0.05 },
  { month: "Dec", uptime: 99.8, responseTime: 245, errorRate: 0.05 },
]

// Chart data for alert distribution
const alertDistributionData = [
  { name: "Leakage", value: 42, fill: "#ef4444" },
  { name: "Battery Low", value: 35, fill: "#f97316" },
  { name: "Communication", value: 28, fill: "#eab308" },
  { name: "Tampering", value: 15, fill: "#ec4899" },
  { name: "Pressure", value: 12, fill: "#8b5cf6" },
  { name: "High Consumption", value: 10, fill: "#0ea5e9" },
  { name: "Temperature", value: 8, fill: "#10b981" },
  { name: "Firmware", value: 5, fill: "#6b7280" },
]

// Chart data for alert trends
const alertTrendData = [
  { month: "Jan", critical: 38, warning: 65, info: 22 },
  { month: "Feb", critical: 40, warning: 68, info: 25 },
  { month: "Mar", critical: 45, warning: 72, info: 28 },
  { month: "Apr", critical: 48, warning: 75, info: 30 },
  { month: "May", critical: 52, warning: 78, info: 32 },
  { month: "Jun", critical: 55, warning: 82, info: 35 },
  { month: "Jul", critical: 58, warning: 85, info: 38 },
  { month: "Aug", critical: 60, warning: 88, info: 40 },
  { month: "Sep", critical: 57, warning: 85, info: 38 },
  { month: "Oct", critical: 54, warning: 80, info: 35 },
  { month: "Nov", critical: 50, warning: 75, info: 32 },
  { month: "Dec", critical: 45, warning: 70, info: 28 },
]

// Chart data for report generation
const reportGenerationData = [
  { month: "Jan", consumption: 28, performance: 22, alerts: 15, custom: 8 },
  { month: "Feb", consumption: 30, performance: 24, alerts: 16, custom: 10 },
  { month: "Mar", consumption: 32, performance: 26, alerts: 18, custom: 12 },
  { month: "Apr", consumption: 35, performance: 28, alerts: 20, custom: 14 },
  { month: "May", consumption: 38, performance: 30, alerts: 22, custom: 16 },
  { month: "Jun", consumption: 40, performance: 32, alerts: 24, custom: 18 },
  { month: "Jul", consumption: 42, performance: 34, alerts: 26, custom: 20 },
  { month: "Aug", consumption: 45, performance: 36, alerts: 28, custom: 22 },
  { month: "Sep", consumption: 42, performance: 34, alerts: 26, custom: 20 },
  { month: "Oct", consumption: 40, performance: 32, alerts: 24, custom: 18 },
  { month: "Nov", consumption: 38, performance: 30, alerts: 22, custom: 16 },
  { month: "Dec", consumption: 35, performance: 28, alerts: 20, custom: 14 },
]

export default function ReportingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedMetricType, setSelectedMetricType] = useState("all")
  const [selectedAlertType, setSelectedAlertType] = useState("all")
  const [selectedReportType, setSelectedReportType] = useState("all")

  // Function to filter consumption data based on search term
  const filterConsumptionData = () => {
    if (!searchTerm) return consumptionData

    return consumptionData.filter((item) => item.region.toLowerCase().includes(searchTerm.toLowerCase()))
  }

  // Function to filter performance data based on search term and metric type
  const filterPerformanceData = () => {
    let filtered = performanceData

    if (selectedMetricType !== "all") {
      filtered = filtered.filter((item) => {
        if (selectedMetricType === "reliability") {
          return ["System Uptime", "Network Reliability", "Error Rate"].includes(item.metric)
        } else if (selectedMetricType === "speed") {
          return ["Response Time", "Processing Speed", "Data Throughput"].includes(item.metric)
        } else if (selectedMetricType === "resource") {
          return ["Battery Efficiency", "Storage Utilization"].includes(item.metric)
        }
        return true
      })
    }

    if (searchTerm) {
      filtered = filtered.filter((item) => item.metric.toLowerCase().includes(searchTerm.toLowerCase()))
    }

    return filtered
  }

  // Function to filter alert report data based on search term and alert type
  const filterAlertReportData = () => {
    let filtered = alertReportData

    if (selectedAlertType !== "all") {
      filtered = filtered.filter((item) => {
        if (selectedAlertType === "critical") {
          return ["Leakage", "Tampering"].includes(item.category)
        } else if (selectedAlertType === "warning") {
          return ["Battery Low", "Communication", "Pressure"].includes(item.category)
        } else if (selectedAlertType === "info") {
          return ["High Consumption", "Temperature", "Firmware"].includes(item.category)
        }
        return true
      })
    }

    if (searchTerm) {
      filtered = filtered.filter((item) => item.category.toLowerCase().includes(searchTerm.toLowerCase()))
    }

    return filtered
  }

  // Function to filter custom reports based on search term and report type
  const filterCustomReports = () => {
    let filtered = customReports

    if (selectedReportType !== "all") {
      filtered = filtered.filter((item) => item.type === selectedReportType)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.id.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    return filtered
  }

  // Function to render search and filter controls for consumption tab
  const renderConsumptionControls = () => (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search regions..."
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Daily</SelectItem>
            <SelectItem value="week">Weekly</SelectItem>
            <SelectItem value="month">Monthly</SelectItem>
            <SelectItem value="quarter">Quarterly</SelectItem>
            <SelectItem value="year">Yearly</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedRegion} onValueChange={setSelectedRegion}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Regions</SelectItem>
            <SelectItem value="riyadh">Riyadh</SelectItem>
            <SelectItem value="makkah">Makkah</SelectItem>
            <SelectItem value="madinah">Madinah</SelectItem>
            <SelectItem value="eastern">Eastern Province</SelectItem>
            <SelectItem value="asir">Asir</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon">
          <Calendar className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon">
          <RefreshCw className="h-4 w-4" />
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>
    </div>
  )

  // Function to render search and filter controls for performance tab
  const renderPerformanceControls = () => (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search metrics..."
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Last 24 Hours</SelectItem>
            <SelectItem value="week">Last 7 Days</SelectItem>
            <SelectItem value="month">Last 30 Days</SelectItem>
            <SelectItem value="quarter">Last 90 Days</SelectItem>
            <SelectItem value="year">Last 365 Days</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedMetricType} onValueChange={setSelectedMetricType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Metric type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Metrics</SelectItem>
            <SelectItem value="reliability">Reliability</SelectItem>
            <SelectItem value="speed">Performance Speed</SelectItem>
            <SelectItem value="resource">Resource Usage</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon">
          <RefreshCw className="h-4 w-4" />
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>
    </div>
  )

  // Function to render search and filter controls for alerts tab
  const renderAlertReportControls = () => (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search alert categories..."
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Last 24 Hours</SelectItem>
            <SelectItem value="week">Last 7 Days</SelectItem>
            <SelectItem value="month">Last 30 Days</SelectItem>
            <SelectItem value="quarter">Last 90 Days</SelectItem>
            <SelectItem value="year">Last 365 Days</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedAlertType} onValueChange={setSelectedAlertType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Alert severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="info">Information</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon">
          <RefreshCw className="h-4 w-4" />
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>
    </div>
  )

  // Function to render search and filter controls for custom reports tab
  const renderCustomReportControls = () => (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search reports..."
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Select value={selectedReportType} onValueChange={setSelectedReportType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Report type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Consumption">Consumption</SelectItem>
            <SelectItem value="Performance">Performance</SelectItem>
            <SelectItem value="Alerts">Alerts</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Report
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
            <Breadcrumb items={[{ title: "Reporting and Analysis", href: "/reporting" }]} />
            <div className="flex items-center">
              <BarChart3 className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Reporting and Analysis</h1>
            </div>
          </div>

          <Tabs defaultValue="consumption" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="consumption">Consumption Reports</TabsTrigger>
              <TabsTrigger value="performance">Performance Reports</TabsTrigger>
              <TabsTrigger value="alerts">Alert Reports</TabsTrigger>
              <TabsTrigger value="custom">Custom Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="consumption" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Water Consumption Analysis</CardTitle>
                      <CardDescription>Analyze water consumption patterns across regions</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                      </Button>
                      <Button>
                        <Save className="mr-2 h-4 w-4" />
                        Save Report
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderConsumptionControls()}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Consumption</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">745,632 m³</div>
                        <p className="text-xs text-muted-foreground">For the selected period</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Average Daily</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">24,532 m³</div>
                        <p className="text-xs text-muted-foreground">Average per day</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Peak Consumption</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">32,145 m³</div>
                        <p className="text-xs text-muted-foreground">Highest daily consumption</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">+5.3%</div>
                        <p className="text-xs text-muted-foreground">Compared to previous period</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="rounded-md border mb-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Region</TableHead>
                          <TableHead className="text-right">Residential (m³)</TableHead>
                          <TableHead className="text-right">Commercial (m³)</TableHead>
                          <TableHead className="text-right">Industrial (m³)</TableHead>
                          <TableHead className="text-right">Total (m³)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filterConsumptionData().map((item) => (
                          <TableRow key={item.region}>
                            <TableCell className="font-medium">{item.region}</TableCell>
                            <TableCell className="text-right">{item.residential.toLocaleString()}</TableCell>
                            <TableCell className="text-right">{item.commercial.toLocaleString()}</TableCell>
                            <TableCell className="text-right">{item.industrial.toLocaleString()}</TableCell>
                            <TableCell className="text-right font-medium">{item.total.toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                        <TableRow>
                          <TableCell className="font-bold">Total</TableCell>
                          <TableCell className="text-right font-bold">
                            {filterConsumptionData()
                              .reduce((sum, item) => sum + item.residential, 0)
                              .toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-bold">
                            {filterConsumptionData()
                              .reduce((sum, item) => sum + item.commercial, 0)
                              .toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-bold">
                            {filterConsumptionData()
                              .reduce((sum, item) => sum + item.industrial, 0)
                              .toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-bold">
                            {filterConsumptionData()
                              .reduce((sum, item) => sum + item.total, 0)
                              .toLocaleString()}
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>

                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Consumption Trends</CardTitle>
                        <CardDescription>Monthly water consumption over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ChartContainer config={{}} className="h-[300px]">
                          <Chart.ComposedChart
                            data={consumptionTrendData}
                            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                          >
                            <Chart.CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <Chart.XAxis dataKey="month" />
                            <Chart.YAxis />
                            <Chart.Tooltip content={<ChartTooltipContent />} />
                            <Chart.Legend />
                            <Chart.Bar dataKey="residential" name="Residential" fill="#0ea5e9" />
                            <Chart.Bar dataKey="commercial" name="Commercial" fill="#f97316" />
                            <Chart.Bar dataKey="industrial" name="Industrial" fill="#8b5cf6" />
                          </Chart.ComposedChart>
                        </ChartContainer>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Consumption by Type</CardTitle>
                        <CardDescription>Distribution by consumer type</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ChartContainer config={{}} className="h-[300px]">
                          <Chart.PieChart>
                            <Chart.Pie
                              data={consumptionDistributionData}
                              cx="50%"
                              cy="50%"
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            />
                            <Chart.Tooltip />
                            <Chart.Legend />
                          </Chart.PieChart>
                        </ChartContainer>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>System Performance Reports</CardTitle>
                      <CardDescription>Analyze system performance metrics</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                      </Button>
                      <Button>
                        <Save className="mr-2 h-4 w-4" />
                        Save Report
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderPerformanceControls()}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">99.8%</div>
                        <div className="flex items-center mt-1">
                          <Badge variant="outline" className="text-green-600 bg-green-50">
                            <Activity className="mr-1 h-3 w-3" />
                            +0.1%
                          </Badge>
                          <span className="text-xs text-muted-foreground ml-2">vs. previous period</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Response Time</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">245 ms</div>
                        <div className="flex items-center mt-1">
                          <Badge variant="outline" className="text-green-600 bg-green-50">
                            <Activity className="mr-1 h-3 w-3" />
                            -12%
                          </Badge>
                          <span className="text-xs text-muted-foreground ml-2">vs. previous period</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Data Throughput</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">1.8 TB</div>
                        <div className="flex items-center mt-1">
                          <Badge variant="outline" className="text-green-600 bg-green-50">
                            <Activity className="mr-1 h-3 w-3" />
                            +15%
                          </Badge>
                          <span className="text-xs text-muted-foreground ml-2">vs. previous period</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">0.05%</div>
                        <div className="flex items-center mt-1">
                          <Badge variant="outline" className="text-green-600 bg-green-50">
                            <Activity className="mr-1 h-3 w-3" />
                            -30%
                          </Badge>
                          <span className="text-xs text-muted-foreground ml-2">vs. previous period</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="rounded-md border mb-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Metric</TableHead>
                          <TableHead className="text-right">Current Value</TableHead>
                          <TableHead className="text-right">Previous Value</TableHead>
                          <TableHead className="text-right">Change</TableHead>
                          <TableHead>Trend</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filterPerformanceData().map((item) => (
                          <TableRow key={item.metric}>
                            <TableCell className="font-medium">{item.metric}</TableCell>
                            <TableCell className="text-right">
                              {item.current} {item.unit}
                            </TableCell>
                            <TableCell className="text-right">
                              {item.previous} {item.unit}
                            </TableCell>
                            <TableCell className="text-right">
                              {item.trend === "up"
                                ? item.metric === "Error Rate" ||
                                  item.metric === "Response Time" ||
                                  item.metric === "Processing Speed" ||
                                  item.metric === "Storage Utilization"
                                  ? `-${Math.abs((((item.current - item.previous) / item.previous) * 100).toFixed(1))}%`
                                  : `+${(((item.current - item.previous) / item.previous) * 100).toFixed(1)}%`
                                : item.metric === "Error Rate" ||
                                    item.metric === "Response Time" ||
                                    item.metric === "Processing Speed" ||
                                    item.metric === "Storage Utilization"
                                  ? `+${Math.abs((((item.current - item.previous) / item.previous) * 100).toFixed(1))}%`
                                  : `-${(((item.previous - item.current) / item.previous) * 100).toFixed(1)}%`}
                            </TableCell>
                            <TableCell>
                              {(item.trend === "up" &&
                                (item.metric === "Error Rate" ||
                                  item.metric === "Response Time" ||
                                  item.metric === "Processing Speed" ||
                                  item.metric === "Storage Utilization")) ||
                              (item.trend === "down" &&
                                !(
                                  item.metric === "Error Rate" ||
                                  item.metric === "Response Time" ||
                                  item.metric === "Processing Speed" ||
                                  item.metric === "Storage Utilization"
                                )) ? (
                                <Badge variant="destructive" className="text-xs">
                                  Worse
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-green-50 text-green-600 text-xs">
                                  Better
                                </Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Performance Trends</CardTitle>
                        <CardDescription>System performance over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ChartContainer config={{}} className="h-[300px]">
                          <Chart.ComposedChart
                            data={performanceTrendData}
                            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                          >
                            <Chart.CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <Chart.XAxis dataKey="month" />
                            <Chart.YAxis yAxisId="left" />
                            <Chart.YAxis yAxisId="right" orientation="right" />
                            <Chart.Tooltip content={<ChartTooltipContent />} />
                            <Chart.Legend />
                            <Chart.Line
                              yAxisId="left"
                              type="monotone"
                              dataKey="uptime"
                              name="System Uptime (%)"
                              stroke="#10b981"
                              strokeWidth={2}
                            />
                            <Chart.Line
                              yAxisId="right"
                              type="monotone"
                              dataKey="responseTime"
                              name="Response Time (ms)"
                              stroke="#f97316"
                              strokeWidth={2}
                            />
                            <Chart.Line
                              yAxisId="right"
                              type="monotone"
                              dataKey="errorRate"
                              name="Error Rate (%)"
                              stroke="#ef4444"
                              strokeWidth={2}
                            />
                          </Chart.ComposedChart>
                        </ChartContainer>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Resource Utilization</CardTitle>
                        <CardDescription>Current system resource usage</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">CPU Usage</span>
                              <span className="text-sm font-medium">42%</span>
                            </div>
                            <Progress value={42} className="h-2" />
                            <p className="text-xs text-muted-foreground">4 cores @ 2.5GHz</p>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Memory Usage</span>
                              <span className="text-sm font-medium">68%</span>
                            </div>
                            <Progress value={68} className="h-2" />
                            <p className="text-xs text-muted-foreground">16.3 GB of 24 GB used</p>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Storage Usage</span>
                              <span className="text-sm font-medium">34%</span>
                            </div>
                            <Progress value={34} className="h-2" />
                            <p className="text-xs text-muted-foreground">1.2 TB of 3.5 TB used</p>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Network Bandwidth</span>
                              <span className="text-sm font-medium">56%</span>
                            </div>
                            <Progress value={56} className="h-2" />
                            <p className="text-xs text-muted-foreground">560 Mbps of 1 Gbps used</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="alerts" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Alert Analysis</CardTitle>
                      <CardDescription>Analyze system alerts and notifications</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                      </Button>
                      <Button>
                        <Save className="mr-2 h-4 w-4" />
                        Save Report
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderAlertReportControls()}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">155</div>
                        <p className="text-xs text-muted-foreground">In the selected period</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">87%</div>
                        <p className="text-xs text-muted-foreground">Alerts successfully resolved</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Response Time</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">45 min</div>
                        <p className="text-xs text-muted-foreground">Time to first response</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-600">57</div>
                        <p className="text-xs text-muted-foreground">37% of total alerts</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="rounded-md border mb-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Alert Category</TableHead>
                          <TableHead className="text-right">Count</TableHead>
                          <TableHead className="text-right">% Resolved</TableHead>
                          <TableHead className="text-right">Avg. Response (min)</TableHead>
                          <TableHead>Trend</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filterAlertReportData().map((item) => (
                          <TableRow key={item.category}>
                            <TableCell className="font-medium">{item.category}</TableCell>
                            <TableCell className="text-right">{item.count}</TableCell>
                            <TableCell className="text-right">{item.percentResolved}%</TableCell>
                            <TableCell className="text-right">{item.avgResponseTime}</TableCell>
                            <TableCell>
                              {item.trend === "down" ? (
                                <Badge variant="outline" className="bg-green-50 text-green-600 text-xs">
                                  Decreasing
                                </Badge>
                              ) : item.trend === "up" ? (
                                <Badge variant="destructive" className="text-xs">
                                  Increasing
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="text-xs">
                                  Stable
                                </Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Alert Trends</CardTitle>
                        <CardDescription>Alert frequency over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ChartContainer config={{}} className="h-[300px]">
                          <Chart.ComposedChart
                            data={alertTrendData}
                            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                          >
                            <Chart.CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <Chart.XAxis dataKey="month" />
                            <Chart.YAxis />
                            <Chart.Tooltip content={<ChartTooltipContent />} />
                            <Chart.Legend />
                            <Chart.Area
                              type="monotone"
                              dataKey="critical"
                              name="Critical"
                              fill="#ef4444"
                              stroke="#ef4444"
                              fillOpacity={0.3}
                            />
                            <Chart.Area
                              type="monotone"
                              dataKey="warning"
                              name="Warning"
                              fill="#f97316"
                              stroke="#f97316"
                              fillOpacity={0.3}
                            />
                            <Chart.Area
                              type="monotone"
                              dataKey="info"
                              name="Info"
                              fill="#0ea5e9"
                              stroke="#0ea5e9"
                              fillOpacity={0.3}
                            />
                          </Chart.ComposedChart>
                        </ChartContainer>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Alert Distribution</CardTitle>
                        <CardDescription>Alerts by category and severity</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ChartContainer config={{}} className="h-[300px]">
                          <Chart.PieChart>
                            <Chart.Pie
                              data={alertDistributionData}
                              cx="50%"
                              cy="50%"
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                              {alertDistributionData.map((entry, index) => (
                                <Chart.Cell key={`cell-${index}`} fill={entry.fill} />
                              ))}
                            </Chart.Pie>
                            <Chart.Tooltip />
                            <Chart.Legend />
                          </Chart.PieChart>
                        </ChartContainer>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="custom" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Custom Reports</CardTitle>
                      <CardDescription>Create and manage custom reports</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Create New Report
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderCustomReportControls()}

                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Report ID</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Created By</TableHead>
                          <TableHead>Created Date</TableHead>
                          <TableHead>Last Run</TableHead>
                          <TableHead>Scheduled</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filterCustomReports().map((report) => (
                          <TableRow key={report.id}>
                            <TableCell className="font-medium">{report.id}</TableCell>
                            <TableCell>{report.name}</TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {report.type === "Consumption" && <Droplets className="mr-1 h-3 w-3" />}
                                {report.type === "Performance" && <Activity className="mr-1 h-3 w-3" />}
                                {report.type === "Alerts" && <AlertTriangle className="mr-1 h-3 w-3" />}
                                {report.type}
                              </Badge>
                            </TableCell>
                            <TableCell>{report.createdBy}</TableCell>
                            <TableCell>{report.createdAt}</TableCell>
                            <TableCell>{report.lastRun}</TableCell>
                            <TableCell>
                              {report.scheduled ? (
                                <Badge variant="outline" className="bg-green-50 text-green-600">
                                  Yes
                                </Badge>
                              ) : (
                                <Badge variant="outline">No</Badge>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button variant="ghost" size="icon">
                                  <Play className="h-4 w-4" />
                                  <span className="sr-only">Run</span>
                                </Button>
                                <Button variant="ghost" size="icon">
                                  <Settings className="h-4 w-4" />
                                  <span className="sr-only">Edit</span>
                                </Button>
                                <Button variant="ghost" size="icon">
                                  <Download className="h-4 w-4" />
                                  <span className="sr-only">Download</span>
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="mt-6 grid gap-4 grid-cols-1 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Report Generation Trends</CardTitle>
                        <CardDescription>Reports generated over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ChartContainer config={{}} className="h-[300px]">
                          <Chart.ComposedChart
                            data={reportGenerationData}
                            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                          >
                            <Chart.CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <Chart.XAxis dataKey="month" />
                            <Chart.YAxis />
                            <Chart.Tooltip content={<ChartTooltipContent />} />
                            <Chart.Legend />
                            <Chart.Bar dataKey="consumption" name="Consumption" stackId="a" fill="#0ea5e9" />
                            <Chart.Bar dataKey="performance" name="Performance" stackId="a" fill="#f97316" />
                            <Chart.Bar dataKey="alerts" name="Alerts" stackId="a" fill="#ef4444" />
                            <Chart.Bar dataKey="custom" name="Custom" stackId="a" fill="#8b5cf6" />
                            <Chart.Line
                              type="monotone"
                              dataKey="consumption"
                              name="Consumption Trend"
                              stroke="#0ea5e9"
                              strokeWidth={2}
                              dot={false}
                            />
                          </Chart.ComposedChart>
                        </ChartContainer>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Report Scheduling</CardTitle>
                        <CardDescription>Schedule reports for automatic generation</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between space-x-2">
                            <Label htmlFor="schedule-monthly" className="flex flex-col space-y-1">
                              <span>Monthly Consumption by Region</span>
                              <span className="font-normal text-xs text-muted-foreground">
                                Runs on the 1st of every month
                              </span>
                            </Label>
                            <Checkbox id="schedule-monthly" checked />
                          </div>
                          <div className="flex items-center justify-between space-x-2">
                            <Label htmlFor="schedule-performance" className="flex flex-col space-y-1">
                              <span>System Performance Trends</span>
                              <span className="font-normal text-xs text-muted-foreground">
                                Runs every Monday at 8:00 AM
                              </span>
                            </Label>
                            <Checkbox id="schedule-performance" checked />
                          </div>
                          <div className="flex items-center justify-between space-x-2">
                            <Label htmlFor="schedule-network" className="flex flex-col space-y-1">
                              <span>Network Reliability Report</span>
                              <span className="font-normal text-xs text-muted-foreground">
                                Runs every day at 6:00 AM
                              </span>
                            </Label>
                            <Checkbox id="schedule-network" checked />
                          </div>
                          <Button variant="outline" className="w-full mt-2">
                            <Clock className="mr-2 h-4 w-4" />
                            Manage Schedules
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

