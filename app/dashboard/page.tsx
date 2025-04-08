"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  AlertTriangle,
  Droplet,
  Gauge,
  Activity,
  Clock,
  Users,
  Settings,
  Database,
  HardDrive,
  Terminal,
  Network,
  ClipboardList,
  FileText,
  Building,
  Layers,
} from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { KPICard } from "@/components/dashboard/kpi-card"
import { MapView } from "@/components/dashboard/map-view"
import { WaterConsumptionChart } from "@/components/dashboard/water-consumption-chart"
import { AlertDistributionChart } from "@/components/dashboard/alert-distribution-chart"
import { DataCollectionChart } from "@/components/dashboard/data-collection-chart"
import { DataSourcesChart } from "@/components/dashboard/data-sources-chart"
import { MeterInstallationChart } from "@/components/dashboard/meter-installation-chart"
import { MeterTypesChart } from "@/components/dashboard/meter-types-chart"
import { ValveOperationsChart } from "@/components/dashboard/valve-operations-chart"
import { ValveTypesChart } from "@/components/dashboard/valve-types-chart"
import { CommandExecutionChart } from "@/components/dashboard/command-execution-chart"
import { CommandTypesChart } from "@/components/dashboard/command-types-chart"
import { WorkOrderChart } from "@/components/dashboard/work-order-chart"
import { WorkOrderTypesChart } from "@/components/dashboard/work-order-types-chart"
import { ReportGenerationChart } from "@/components/dashboard/report-generation-chart"
import { ReportTypesChart } from "@/components/dashboard/report-types-chart"
import { UserActivityChart } from "@/components/dashboard/user-activity-chart"
import { UserRolesChart } from "@/components/dashboard/user-roles-chart"
import { SystemResourceChart } from "@/components/dashboard/system-resource-chart"
import { ApiPerformanceChart } from "@/components/dashboard/api-performance-chart"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      <MainNav />
      <div className="flex flex-1">
        <Sidebar className={sidebarOpen ? "" : "hidden"} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "Dashboard", href: "/dashboard" }]} />
            <div className="flex items-center">
              <LayoutDashboard className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            </div>
          </div>

          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="overview">
                <LayoutDashboard className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="data">
                <Database className="h-4 w-4 mr-2" />
                Data
              </TabsTrigger>
              <TabsTrigger value="meters">
                <HardDrive className="h-4 w-4 mr-2" />
                Meters
              </TabsTrigger>
              <TabsTrigger value="valves">
                <Droplet className="h-4 w-4 mr-2" />
                Valves
              </TabsTrigger>
              <TabsTrigger value="commands">
                <Terminal className="h-4 w-4 mr-2" />
                Commands
              </TabsTrigger>
              <TabsTrigger value="network">
                <Network className="h-4 w-4 mr-2" />
                Network
              </TabsTrigger>
              <TabsTrigger value="work-orders">
                <ClipboardList className="h-4 w-4 mr-2" />
                Work Orders
              </TabsTrigger>
              <TabsTrigger value="reports">
                <FileText className="h-4 w-4 mr-2" />
                Reports
              </TabsTrigger>
              <TabsTrigger value="users">
                <Users className="h-4 w-4 mr-2" />
                Users
              </TabsTrigger>
              <TabsTrigger value="system">
                <Settings className="h-4 w-4 mr-2" />
                System
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <KPICard
                  title="Total Water Consumption"
                  value="2,543,892"
                  unit="m³"
                  change={5.25}
                  icon={Droplet}
                  description="Total water consumption this month"
                  viewMoreUrl="/data-management"
                />
                <KPICard
                  title="Active Meters"
                  value="8,942"
                  unit="devices"
                  change={2.5}
                  icon={Gauge}
                  description="Connected and reporting meters"
                  viewMoreUrl="/meter-management"
                />
                <KPICard
                  title="Leakage Rate"
                  value="3.2"
                  unit="%"
                  change={-0.8}
                  icon={Activity}
                  description="System-wide water loss percentage"
                  viewMoreUrl="/network-management"
                />
                <KPICard
                  title="Alerts"
                  value="24"
                  unit="active"
                  change={12}
                  icon={AlertTriangle}
                  description="Unresolved system alerts"
                  changeColor="text-red-600"
                  viewMoreUrl="/alerts"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="lg:col-span-4">
                  <CardHeader>
                    <CardTitle>Water Consumption Trend</CardTitle>
                    <CardDescription>Daily consumption over the past 30 days</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <WaterConsumptionChart />
                  </CardContent>
                </Card>
                <Card className="lg:col-span-3">
                  <CardHeader>
                    <CardTitle>Alert Distribution</CardTitle>
                    <CardDescription>Types of active alerts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AlertDistributionChart />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Network Overview</CardTitle>
                  <CardDescription>Geographic distribution of meters and alerts</CardDescription>
                </CardHeader>
                <CardContent>
                  <MapView />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="data" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Data Management Dashboard</CardTitle>
                  <CardDescription>Overview of system data and analytics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <KPICard
                      title="Total Data Points"
                      value="12.5M"
                      unit="records"
                      change={8.3}
                      icon={Database}
                      description="Collected this month"
                      viewMoreUrl="/data-management"
                    />
                    <KPICard
                      title="Data Quality"
                      value="98.7"
                      unit="%"
                      change={1.2}
                      icon={Activity}
                      description="Valid data points"
                      viewMoreUrl="/data-management"
                    />
                    <KPICard
                      title="Storage Used"
                      value="1.2"
                      unit="TB"
                      change={5.4}
                      icon={HardDrive}
                      description="Total data storage"
                      viewMoreUrl="/data-management"
                    />
                    <KPICard
                      title="Processing Time"
                      value="1.8"
                      unit="sec"
                      change={-0.3}
                      icon={Clock}
                      description="Average query time"
                      viewMoreUrl="/data-management"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-6">
                    <Card className="lg:col-span-4">
                      <CardHeader>
                        <CardTitle>Data Collection Trend</CardTitle>
                        <CardDescription>Daily data points collected over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <DataCollectionChart />
                      </CardContent>
                    </Card>
                    <Card className="lg:col-span-3">
                      <CardHeader>
                        <CardTitle>Data Sources</CardTitle>
                        <CardDescription>Distribution by source type</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <DataSourcesChart />
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Data Imports</CardTitle>
                      <CardDescription>Latest data import activities</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-md border">
                        <div className="relative w-full overflow-auto">
                          <table className="w-full caption-bottom text-sm">
                            <thead>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium">Import ID</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Source</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Records</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Date</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">IMP-2023-04-15</td>
                                <td className="p-4 align-middle">Meter Readings</td>
                                <td className="p-4 align-middle">24,532</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Completed
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-15 09:32:15</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                                      <span className="sr-only">View details</span>
                                      <FileText className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">IMP-2023-04-14</td>
                                <td className="p-4 align-middle">Valve Status</td>
                                <td className="p-4 align-middle">3,245</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Completed
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-14 14:45:22</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                                      <span className="sr-only">View details</span>
                                      <FileText className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">IMP-2023-04-13</td>
                                <td className="p-4 align-middle">Pressure Sensors</td>
                                <td className="p-4 align-middle">12,876</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-300">
                                    Partial
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-13 08:12:45</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                                      <span className="sr-only">View details</span>
                                      <FileText className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="meters" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Meter Management Dashboard</CardTitle>
                  <CardDescription>Overview of water meters and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <KPICard
                      title="Total Meters"
                      value="9,842"
                      unit="devices"
                      change={3.2}
                      icon={Gauge}
                      description="Installed meters"
                      viewMoreUrl="/meter-management"
                    />
                    <KPICard
                      title="Active Meters"
                      value="8,942"
                      unit="devices"
                      change={2.5}
                      icon={Activity}
                      description="Reporting meters"
                      viewMoreUrl="/meter-management"
                    />
                    <KPICard
                      title="Battery Health"
                      value="92.3"
                      unit="%"
                      change={-0.8}
                      icon={Activity}
                      description="Average battery level"
                      viewMoreUrl="/meter-management"
                    />
                    <KPICard
                      title="Maintenance Due"
                      value="124"
                      unit="meters"
                      change={15}
                      icon={Settings}
                      description="Scheduled maintenance"
                      viewMoreUrl="/meter-management"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-6">
                    <Card className="lg:col-span-4">
                      <CardHeader>
                        <CardTitle>Meter Installation Trend</CardTitle>
                        <CardDescription>New meter installations over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <MeterInstallationChart />
                      </CardContent>
                    </Card>
                    <Card className="lg:col-span-3">
                      <CardHeader>
                        <CardTitle>Meter Types</CardTitle>
                        <CardDescription>Distribution by meter model</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <MeterTypesChart />
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Meters Requiring Attention</CardTitle>
                      <CardDescription>Meters with alerts or maintenance needs</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-md border">
                        <div className="relative w-full overflow-auto">
                          <table className="w-full caption-bottom text-sm">
                            <thead>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium">Meter ID</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Location</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Issue</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Last Reading</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>M-5432</span>
                                    <a
                                      href="/meter-management?meterId=M-5432"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Riyadh - North District</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-300">
                                    Alert
                                  </span>
                                </td>
                                <td className="p-4 align-middle">Communication Error</td>
                                <td className="p-4 align-middle">2023-04-12 08:45:22</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                                      <span className="sr-only">View details</span>
                                      <FileText className="h-4 w-4" />
                                    </button>
                                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                                      <span className="sr-only">Create work order</span>
                                      <ClipboardList className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>M-2341</span>
                                    <a
                                      href="/meter-management?meterId=M-2341"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Jeddah - East Zone</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-300">
                                    Maintenance
                                  </span>
                                </td>
                                <td className="p-4 align-middle">Battery Replacement</td>
                                <td className="p-4 align-middle">2023-04-14 12:32:10</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                                      <span className="sr-only">View details</span>
                                      <FileText className="h-4 w-4" />
                                    </button>
                                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                                      <span className="sr-only">Create work order</span>
                                      <ClipboardList className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>M-7890</span>
                                    <a
                                      href="/meter-management?meterId=M-7890"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Dammam - Central Area</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-300">
                                    Alert
                                  </span>
                                </td>
                                <td className="p-4 align-middle">Unusual Flow Pattern</td>
                                <td className="p-4 align-middle">2023-04-15 06:12:45</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                                      <span className="sr-only">View details</span>
                                      <FileText className="h-4 w-4" />
                                    </button>
                                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                                      <span className="sr-only">Create work order</span>
                                      <ClipboardList className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="valves" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Valve Management Dashboard</CardTitle>
                  <CardDescription>Overview of system valves and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <KPICard
                      title="Total Valves"
                      value="3,245"
                      unit="devices"
                      change={1.8}
                      icon={Droplet}
                      description="Installed valves"
                      viewMoreUrl="/valve-management"
                    />
                    <KPICard
                      title="Remote Controlled"
                      value="1,842"
                      unit="valves"
                      change={5.2}
                      icon={Terminal}
                      description="Remotely operable"
                      viewMoreUrl="/valve-management"
                    />
                    <KPICard
                      title="Valve Health"
                      value="94.7"
                      unit="%"
                      change={0.5}
                      icon={Activity}
                      description="Operational status"
                      viewMoreUrl="/valve-management"
                    />
                    <KPICard
                      title="Maintenance Due"
                      value="78"
                      unit="valves"
                      change={-12}
                      icon={Settings}
                      description="Scheduled maintenance"
                      viewMoreUrl="/valve-management"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-6">
                    <Card className="lg:col-span-4">
                      <CardHeader>
                        <CardTitle>Valve Operations</CardTitle>
                        <CardDescription>Remote valve operations over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ValveOperationsChart />
                      </CardContent>
                    </Card>
                    <Card className="lg:col-span-3">
                      <CardHeader>
                        <CardTitle>Valve Types</CardTitle>
                        <CardDescription>Distribution by valve type</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ValveTypesChart />
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Valve Operations</CardTitle>
                      <CardDescription>Latest valve control activities</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-md border">
                        <div className="relative w-full overflow-auto">
                          <table className="w-full caption-bottom text-sm">
                            <thead>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium">Valve ID</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Location</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Operation</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Timestamp</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Operator</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>V-1234</span>
                                    <a
                                      href="/valve-management?valveId=V-1234"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Riyadh - North District</td>
                                <td className="p-4 align-middle">Close</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Success
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-15 14:32:45</td>
                                <td className="p-4 align-middle">Ahmed Khalid</td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>V-5678</span>
                                    <a
                                      href="/valve-management?valveId=V-5678"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Jeddah - West Zone</td>
                                <td className="p-4 align-middle">Open</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Success
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-15 10:15:22</td>
                                <td className="p-4 align-middle">Mohammed Ali</td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>V-9012</span>
                                    <a
                                      href="/valve-management?valveId=V-9012"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Dammam - South Area</td>
                                <td className="p-4 align-middle">Adjust (75%)</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-300">
                                    Partial
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-14 16:45:10</td>
                                <td className="p-4 align-middle">Sara Ahmed</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="commands" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Remote Commands Dashboard</CardTitle>
                  <CardDescription>Overview of remote command operations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <KPICard
                      title="Commands Issued"
                      value="1,542"
                      unit="commands"
                      change={7.2}
                      icon={Terminal}
                      description="Total commands this month"
                      viewMoreUrl="/remote-commands"
                    />
                    <KPICard
                      title="Success Rate"
                      value="98.5"
                      unit="%"
                      change={0.3}
                      icon={Activity}
                      description="Successful command executions"
                      viewMoreUrl="/remote-commands"
                    />
                    <KPICard
                      title="Average Latency"
                      value="245"
                      unit="ms"
                      change={-15}
                      icon={Clock}
                      description="Command response time"
                      viewMoreUrl="/remote-commands"
                    />
                    <KPICard
                      title="Errors"
                      value="23"
                      unit="errors"
                      change={5}
                      icon={AlertTriangle}
                      description="Failed command executions"
                      changeColor="text-red-600"
                      viewMoreUrl="/remote-commands"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-6">
                    <Card className="lg:col-span-4">
                      <CardHeader>
                        <CardTitle>Command Execution Trend</CardTitle>
                        <CardDescription>Daily command executions over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <CommandExecutionChart />
                      </CardContent>
                    </Card>
                    <Card className="lg:col-span-3">
                      <CardHeader>
                        <CardTitle>Command Types</CardTitle>
                        <CardDescription>Distribution by command type</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <CommandTypesChart />
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Commands</CardTitle>
                      <CardDescription>Latest command execution activities</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-md border">
                        <div className="relative w-full overflow-auto">
                          <table className="w-full caption-bottom text-sm">
                            <thead>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium">Command ID</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Valve ID</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Command</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Timestamp</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Operator</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">CMD-2023-04-15-001</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>V-1234</span>
                                    <a
                                      href="/valve-management?valveId=V-1234"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Close Valve</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Success
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-15 14:32:45</td>
                                <td className="p-4 align-middle">Ahmed Khalid</td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">CMD-2023-04-15-002</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>V-5678</span>
                                    <a
                                      href="/valve-management?valveId=V-5678"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Open Valve</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Success
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-15 10:15:22</td>
                                <td className="p-4 align-middle">Mohammed Ali</td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">CMD-2023-04-14-003</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>V-9012</span>
                                    <a
                                      href="/valve-management?valveId=V-9012"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Adjust Valve (75%)</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-300">
                                    Partial
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-14 16:45:10</td>
                                <td className="p-4 align-middle">Sara Ahmed</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="network" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Network Management Dashboard</CardTitle>
                  <CardDescription>Overview of water distribution network</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <KPICard
                      title="Total Organizations"
                      value="5"
                      unit="orgs"
                      change={1}
                      icon={Building}
                      description="Registered organizations"
                      viewMoreUrl="/network-management"
                    />
                    <KPICard
                      title="Active DMAs"
                      value="4"
                      unit="areas"
                      change={0}
                      icon={Layers}
                      description="District Metered Areas"
                      viewMoreUrl="/network-management"
                    />
                    <KPICard
                      title="Leakage Index"
                      value="2.8"
                      unit="avg"
                      change={-0.3}
                      icon={Droplet}
                      description="Average leakage index"
                      viewMoreUrl="/network-management"
                    />
                    <KPICard
                      title="Pressure"
                      value="4.1"
                      unit="bar"
                      change={0.2}
                      icon={Gauge}
                      description="Average system pressure"
                      viewMoreUrl="/network-management"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-6">
                    <Card className="lg:col-span-4">
                      <CardHeader>
                        <CardTitle>District Metered Areas (DMAs)</CardTitle>
                        <CardDescription>Manage and analyze water distribution networks</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="rounded-md border">
                          <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm">
                              <thead>
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                  <th className="h-12 px-4 text-left align-middle font-medium">DMA ID</th>
                                  <th className="h-12 px-4 text-left align-middle font-medium">Name</th>
                                  <th className="h-12 px-4 text-left align-middle font-medium">Region</th>
                                  <th className="h-12 px-4 text-left align-middle font-medium">Meters</th>
                                  <th className="h-12 px-4 text-left align-middle font-medium">Leakage Index</th>
                                  <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                  <td className="p-4 align-middle font-medium">DMA-001</td>
                                  <td className="p-4 align-middle">Riyadh Central District</td>
                                  <td className="p-4 align-middle">Riyadh</td>
                                  <td className="p-4 align-middle">78</td>
                                  <td className="p-4 align-middle">
                                    <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                                      Low
                                    </span>
                                  </td>
                                  <td className="p-4 align-middle">
                                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                      Active
                                    </span>
                                  </td>
                                </tr>
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                  <td className="p-4 align-middle font-medium">DMA-002</td>
                                  <td className="p-4 align-middle">Makkah Holy Sites</td>
                                  <td className="p-4 align-middle">Makkah</td>
                                  <td className="p-4 align-middle">65</td>
                                  <td className="p-4 align-middle">
                                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                      Very Low
                                    </span>
                                  </td>
                                  <td className="p-4 align-middle">
                                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                      Active
                                    </span>
                                  </td>
                                </tr>
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                  <td className="p-4 align-middle font-medium">DMA-003</td>
                                  <td className="p-4 align-middle">Dammam Industrial Zone</td>
                                  <td className="p-4 align-middle">Eastern Province</td>
                                  <td className="p-4 align-middle">42</td>
                                  <td className="p-4 align-middle">
                                    <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                                      Medium
                                    </span>
                                  </td>
                                  <td className="p-4 align-middle">
                                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                      Active
                                    </span>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="lg:col-span-3">
                      <CardHeader>
                        <CardTitle>Organizations</CardTitle>
                        <CardDescription>Custom organizations with meter visibility</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="rounded-md border">
                          <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm">
                              <thead>
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                  <th className="h-12 px-4 text-left align-middle font-medium">ID</th>
                                  <th className="h-12 px-4 text-left align-middle font-medium">Name</th>
                                  <th className="h-12 px-4 text-left align-middle font-medium">Type</th>
                                  <th className="h-12 px-4 text-left align-middle font-medium">Meters</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                  <td className="p-4 align-middle font-medium">ORG-001</td>
                                  <td className="p-4 align-middle">Riyadh Water Authority</td>
                                  <td className="p-4 align-middle">Government</td>
                                  <td className="p-4 align-middle">245</td>
                                </tr>
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                  <td className="p-4 align-middle font-medium">ORG-002</td>
                                  <td className="p-4 align-middle">Makkah Municipality</td>
                                  <td className="p-4 align-middle">Government</td>
                                  <td className="p-4 align-middle">187</td>
                                </tr>
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                  <td className="p-4 align-middle font-medium">ORG-003</td>
                                  <td className="p-4 align-middle">Eastern Region Water Company</td>
                                  <td className="p-4 align-middle">Private</td>
                                  <td className="p-4 align-middle">156</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>DMA Analysis Tools</CardTitle>
                      <CardDescription>Tools for analyzing water distribution network performance</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">Water Balance</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">
                              Calculate water balance and identify potential leakage areas within DMAs
                            </p>
                            <div className="mt-4">
                              <Button variant="outline" className="w-full">
                                <FileText className="mr-2 h-4 w-4" />
                                Generate Report
                              </Button>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">Pressure Management</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">
                              Monitor and optimize pressure levels across the distribution network
                            </p>
                            <div className="mt-4">
                              <Button variant="outline" className="w-full">
                                <Settings className="mr-2 h-4 w-4" />
                                Configure Settings
                              </Button>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="sm:col-span-2 lg:col-span-1">
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">Network Modeling</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">
                              Create hydraulic models to simulate and optimize network performance
                            </p>
                            <div className="mt-4">
                              <Button variant="outline" className="w-full">
                                <Layers className="mr-2 h-4 w-4" />
                                Open Modeler
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="work-orders" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Work Order Dashboard</CardTitle>
                  <CardDescription>Overview of maintenance and service tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <KPICard
                      title="Open Work Orders"
                      value="45"
                      unit="orders"
                      change={-3}
                      icon={ClipboardList}
                      description="Current open tasks"
                      viewMoreUrl="/work-order-management"
                    />
                    <KPICard
                      title="Completed Work Orders"
                      value="234"
                      unit="orders"
                      change={12}
                      icon={Activity}
                      description="Tasks completed this month"
                      viewMoreUrl="/work-order-management"
                    />
                    <KPICard
                      title="Average Completion Time"
                      value="3.2"
                      unit="days"
                      change={-0.5}
                      icon={Clock}
                      description="Average time to complete a task"
                      viewMoreUrl="/work-order-management"
                    />
                    <KPICard
                      title="Overdue Work Orders"
                      value="5"
                      unit="orders"
                      change={2}
                      icon={AlertTriangle}
                      description="Tasks past due date"
                      changeColor="text-red-600"
                      viewMoreUrl="/work-order-management"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-6">
                    <Card className="lg:col-span-4">
                      <CardHeader>
                        <CardTitle>Work Order Trend</CardTitle>
                        <CardDescription>Monthly work orders created over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <WorkOrderChart />
                      </CardContent>
                    </Card>
                    <Card className="lg:col-span-3">
                      <CardHeader>
                        <CardTitle>Work Order Types</CardTitle>
                        <CardDescription>Distribution by work order type</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <WorkOrderTypesChart />
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Work Orders</CardTitle>
                      <CardDescription>Latest work order activities</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-md border">
                        <div className="relative w-full overflow-auto">
                          <table className="w-full caption-bottom text-sm">
                            <thead>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium">Order ID</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Asset</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Type</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Created</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Assigned To</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">WO-2023-04-15-001</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>M-5432</span>
                                    <a
                                      href="/meter-management?meterId=M-5432"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Meter Repair</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-300">
                                    In Progress
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-15 08:00</td>
                                <td className="p-4 align-middle">Ali Hassan</td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">WO-2023-04-14-002</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>V-5678</span>
                                    <a
                                      href="/valve-management?valveId=V-5678"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Valve Maintenance</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Completed
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-14 12:00</td>
                                <td className="p-4 align-middle">Sara Ahmed</td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">WO-2023-04-13-003</td>
                                <td className="p-4 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span>P-1234</span>
                                    <a
                                      href="/pump-management?pumpId=P-1234"
                                      className="text-primary hover:text-primary/80"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-link"
                                      >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                      </svg>
                                    </a>
                                  </div>
                                </td>
                                <td className="p-4 align-middle">Pump Inspection</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-300">
                                    Overdue
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2023-04-13 16:00</td>
                                <td className="p-4 align-middle">Khaled Ibrahim</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Reporting Dashboard</CardTitle>
                  <CardDescription>System analytics and reporting</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <KPICard
                      title="Generated Reports"
                      value="125"
                      unit="reports"
                      change={8}
                      icon={FileText}
                      description="Reports generated this month"
                      viewMoreUrl="/reporting"
                    />
                    <KPICard
                      title="Scheduled Reports"
                      value="32"
                      unit="reports"
                      change={2}
                      icon={Clock}
                      description="Automated report schedules"
                      viewMoreUrl="/reporting"
                    />
                    <KPICard
                      title="Average Report Size"
                      value="2.5"
                      unit="MB"
                      change={0.3}
                      icon={HardDrive}
                      description="Average size of generated reports"
                      viewMoreUrl="/reporting"
                    />
                    <KPICard
                      title="Report Errors"
                      value="2"
                      unit="errors"
                      change={1}
                      icon={AlertTriangle}
                      description="Failed report generations"
                      changeColor="text-red-600"
                      viewMoreUrl="/reporting"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-6">
                    <Card className="lg:col-span-4">
                      <CardHeader>
                        <CardTitle>Report Generation Trend</CardTitle>
                        <CardDescription>Daily reports generated over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ReportGenerationChart />
                      </CardContent>
                    </Card>
                    <Card className="lg:col-span-3">
                      <CardHeader>
                        <CardTitle>Report Types</CardTitle>
                        <CardDescription>Distribution by report type</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ReportTypesChart />
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Reports</CardTitle>
                      <CardDescription>Latest report generation activities</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-md border">
                        <div className="relative w-full overflow-auto">
                          <table className="w-full caption-bottom text-sm">
                            <thead>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium">Report ID</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Type</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Generated</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Size</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">RPT-2023-04-15-001</td>
                                <td className="p-4 align-middle">Consumption Report</td>
                                <td className="p-4 align-middle">2023-04-15 14:32:45</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Success
                                  </span>
                                </td>
                                <td className="p-4 align-middle">2.3 MB</td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">RPT-2023-04-15-002</td>
                                <td className="p-4 align-middle">Leakage Report</td>
                                <td className="p-4 align-middle">2023-04-15 10:15:22</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Success
                                  </span>
                                </td>
                                <td className="p-4 align-middle">1.8 MB</td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">RPT-2023-04-14-003</td>
                                <td className="p-4 align-middle">Valve Status Report</td>
                                <td className="p-4 align-middle">2023-04-14 16:45:10</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Success
                                  </span>
                                </td>
                                <td className="p-4 align-middle">3.1 MB</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="users" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>User Management Dashboard</CardTitle>
                  <CardDescription>Overview of system users and permissions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <KPICard
                      title="Total Users"
                      value="42"
                      unit="users"
                      change={2}
                      icon={Users}
                      description="Registered system users"
                      viewMoreUrl="/user-management"
                    />
                    <KPICard
                      title="Active Users"
                      value="28"
                      unit="users"
                      change={1}
                      icon={Activity}
                      description="Users active in the last month"
                      viewMoreUrl="/user-management"
                    />
                    <KPICard
                      title="New Users"
                      value="3"
                      unit="users"
                      change={3}
                      icon={Users}
                      description="Users registered this month"
                      viewMoreUrl="/user-management"
                    />
                    <KPICard
                      title="Inactive Users"
                      value="14"
                      unit="users"
                      change={-1}
                      icon={AlertTriangle}
                      description="Users inactive for over 3 months"
                      changeColor="text-red-600"
                      viewMoreUrl="/user-management"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-6">
                    <Card className="lg:col-span-4">
                      <CardHeader>
                        <CardTitle>User Activity Trend</CardTitle>
                        <CardDescription>Daily user logins over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <UserActivityChart />
                      </CardContent>
                    </Card>
                    <Card className="lg:col-span-3">
                      <CardHeader>
                        <CardTitle>User Roles</CardTitle>
                        <CardDescription>Distribution by user role</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <UserRolesChart />
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Users</CardTitle>
                      <CardDescription>Latest user accounts created</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-md border">
                        <div className="relative w-full overflow-auto">
                          <table className="w-full caption-bottom text-sm">
                            <thead>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium">User ID</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Name</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Role</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Last Login</th>
                                <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">U-1234</td>
                                <td className="p-4 align-middle">Ahmed Khalid</td>
                                <td className="p-4 align-middle">Administrator</td>
                                <td className="p-4 align-middle">2023-04-15 14:32:45</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">U-5678</td>
                                <td className="p-4 align-middle">Sara Ahmed</td>
                                <td className="p-4 align-middle">Operator</td>
                                <td className="p-4 align-middle">2023-04-15 10:15:22</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle">U-9012</td>
                                <td className="p-4 align-middle">Mohammed Ali</td>
                                <td className="p-4 align-middle">Viewer</td>
                                <td className="p-4 align-middle">2023-04-14 16:45:10</td>
                                <td className="p-4 align-middle">
                                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-300">
                                    Inactive
                                  </span>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="system" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>System Performance Dashboard</CardTitle>
                  <CardDescription>Technical performance metrics and system health</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <KPICard
                      title="Server Response"
                      value="42"
                      unit="ms"
                      change={-12.5}
                      icon={Activity}
                      description="Average API response time"
                      viewMoreUrl="/system-admin"
                    />
                    <KPICard
                      title="System Uptime"
                      value="99.98"
                      unit="%"
                      change={0.02}
                      icon={Clock}
                      description="Last 30 days availability"
                      viewMoreUrl="/system-admin"
                    />
                    <KPICard
                      title="CPU Usage"
                      value="32"
                      unit="%"
                      change={5.4}
                      icon={Settings}
                      description="Average server load"
                      viewMoreUrl="/system-admin"
                    />
                    <KPICard
                      title="Memory Usage"
                      value="4.2"
                      unit="GB"
                      change={-2.1}
                      icon={HardDrive}
                      description="Current RAM allocation"
                      viewMoreUrl="/system-admin"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-6">
                    <Card className="lg:col-span-4">
                      <CardHeader>
                        <CardTitle>System Resource Usage</CardTitle>
                        <CardDescription>CPU, Memory, and Disk usage over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <SystemResourceChart />
                      </CardContent>
                    </Card>
                    <Card className="lg:col-span-3">
                      <CardHeader>
                        <CardTitle>System Events</CardTitle>
                        <CardDescription>Recent system notifications</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-start gap-4">
                            <div className="rounded-full p-2 bg-green-100 dark:bg-green-900">
                              <Clock className="h-4 w-4 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">Database Backup Completed</p>
                              <p className="text-xs text-muted-foreground">Full system backup successfully completed</p>
                              <p className="text-xs text-muted-foreground">
                                <Clock className="inline h-3 w-3 mr-1" />2 hours ago
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4">
                            <div className="rounded-full p-2 bg-blue-100 dark:bg-blue-900">
                              <Settings className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">System Update Applied</p>
                              <p className="text-xs text-muted-foreground">Version 2.4.5 successfully installed</p>
                              <p className="text-xs text-muted-foreground">
                                <Clock className="inline h-3 w-3 mr-1" />1 day ago
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4">
                            <div className="rounded-full p-2 bg-amber-100 dark:bg-amber-900">
                              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">High CPU Usage Detected</p>
                              <p className="text-xs text-muted-foreground">CPU usage peaked at 78% for 15 minutes</p>
                              <p className="text-xs text-muted-foreground">
                                <Clock className="inline h-3 w-3 mr-1" />2 days ago
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>API Performance</CardTitle>
                        <CardDescription>Response times and success rates</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ApiPerformanceChart />
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle>Database Performance</CardTitle>
                        <CardDescription>Query times and database metrics</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-medium">Average Query Time</p>
                              <div className="h-2 w-full rounded-full bg-muted">
                                <div className="h-2 rounded-full bg-green-500" style={{ width: "85%" }}></div>
                              </div>
                            </div>
                            <div className="text-sm font-medium">42ms</div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-medium">Database Size</p>
                              <div className="h-2 w-full rounded-full bg-muted">
                                <div className="h-2 rounded-full bg-blue-500" style={{ width: "65%" }}></div>
                              </div>
                            </div>
                            <div className="text-sm font-medium">1.2TB / 2TB</div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-medium">Connection Pool</p>
                              <div className="h-2 w-full rounded-full bg-muted">
                                <div className="h-2 rounded-full bg-green-500" style={{ width: "45%" }}></div>
                              </div>
                            </div>
                            <div className="text-sm font-medium">45% Used</div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-medium">Index Performance</p>
                              <div className="h-2 w-full rounded-full bg-muted">
                                <div className="h-2 rounded-full bg-green-500" style={{ width: "92%" }}></div>
                              </div>
                            </div>
                            <div className="text-sm font-medium">92% Optimal</div>
                          </div>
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

