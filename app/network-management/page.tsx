"use client"

import { useState } from "react"
import {
  Network,
  RefreshCw,
  Search,
  Plus,
  Users,
  Shield,
  FileText,
  Layers,
  Building,
  Settings,
  MapPin,
  Link,
  Check,
} from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

// Mock data for organizations
const organizations = [
  {
    id: "ORG-001",
    name: "Riyadh Water Authority",
    type: "Government",
    meterCount: 245,
    regions: ["Riyadh"],
    status: "Active",
    createdAt: "2023-01-15",
  },
  {
    id: "ORG-002",
    name: "Makkah Municipality",
    type: "Government",
    meterCount: 187,
    regions: ["Makkah"],
    status: "Active",
    createdAt: "2023-02-10",
  },
  {
    id: "ORG-003",
    name: "Eastern Region Water Company",
    type: "Private",
    meterCount: 156,
    regions: ["Eastern Province"],
    status: "Active",
    createdAt: "2023-03-05",
  },
  {
    id: "ORG-004",
    name: "Jeddah Water Distribution",
    type: "Private",
    meterCount: 203,
    regions: ["Makkah"],
    status: "Active",
    createdAt: "2023-04-20",
  },
  {
    id: "ORG-005",
    name: "Northern Borders Water Authority",
    type: "Government",
    meterCount: 89,
    regions: ["Northern Borders"],
    status: "Inactive",
    createdAt: "2023-05-12",
  },
]

// Mock data for DMAs
const dmas = [
  {
    id: "DMA-001",
    name: "Riyadh Central District",
    region: "Riyadh",
    meterCount: 78,
    inletMeters: 3,
    outletMeters: 2,
    status: "Active",
    leakageIndex: "Low",
    pressureAvg: "4.2 bar",
  },
  {
    id: "DMA-002",
    name: "Makkah Holy Sites",
    region: "Makkah",
    meterCount: 65,
    inletMeters: 2,
    outletMeters: 1,
    status: "Active",
    leakageIndex: "Very Low",
    pressureAvg: "3.8 bar",
  },
  {
    id: "DMA-003",
    name: "Dammam Industrial Zone",
    region: "Eastern Province",
    meterCount: 42,
    inletMeters: 2,
    outletMeters: 2,
    status: "Active",
    leakageIndex: "Medium",
    pressureAvg: "5.1 bar",
  },
  {
    id: "DMA-004",
    name: "Jeddah Coastal Area",
    region: "Makkah",
    meterCount: 56,
    inletMeters: 3,
    outletMeters: 2,
    status: "Active",
    leakageIndex: "Low",
    pressureAvg: "3.9 bar",
  },
  {
    id: "DMA-005",
    name: "Tabuk Northern District",
    region: "Tabuk",
    meterCount: 31,
    inletMeters: 1,
    outletMeters: 1,
    status: "Inactive",
    leakageIndex: "High",
    pressureAvg: "2.7 bar",
  },
]

// Mock data for permissions
const permissions = [
  {
    id: "PERM-001",
    organizationId: "ORG-001",
    organizationName: "Riyadh Water Authority",
    accessLevel: "Full Access",
    dmaAccess: ["DMA-001"],
    userCount: 15,
    lastModified: "2023-11-10",
  },
  {
    id: "PERM-002",
    organizationId: "ORG-002",
    organizationName: "Makkah Municipality",
    accessLevel: "Read Only",
    dmaAccess: ["DMA-002"],
    userCount: 8,
    lastModified: "2023-10-25",
  },
  {
    id: "PERM-003",
    organizationId: "ORG-003",
    organizationName: "Eastern Region Water Company",
    accessLevel: "Standard",
    dmaAccess: ["DMA-003"],
    userCount: 12,
    lastModified: "2023-11-05",
  },
  {
    id: "PERM-004",
    organizationId: "ORG-004",
    organizationName: "Jeddah Water Distribution",
    accessLevel: "Limited",
    dmaAccess: ["DMA-004"],
    userCount: 6,
    lastModified: "2023-11-15",
  },
  {
    id: "PERM-005",
    organizationId: "ORG-005",
    organizationName: "Northern Borders Water Authority",
    accessLevel: "Read Only",
    dmaAccess: ["DMA-005"],
    userCount: 4,
    lastModified: "2023-10-30",
  },
]

export default function NetworkManagementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      <MainNav />
      <div className="flex flex-1">
        <Sidebar className={sidebarOpen ? "" : "hidden"} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "Network Management", href: "/network-management" }]} />
            <div className="flex items-center">
              <Network className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Network Management</h1>
            </div>
          </div>

          <Tabs defaultValue="organizations" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="organizations">Organizations</TabsTrigger>
              <TabsTrigger value="dmas">District Metered Areas</TabsTrigger>
              <TabsTrigger value="permissions">Permissions</TabsTrigger>
              <TabsTrigger value="grouping">Meter Grouping</TabsTrigger>
            </TabsList>

            {/* Organizations Tab */}
            <TabsContent value="organizations" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Custom Organizations</CardTitle>
                      <CardDescription>Create and manage organizations with specific meter visibility</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Create Organization
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full max-w-sm">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input type="search" placeholder="Search organizations..." className="w-full pl-8" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Select defaultValue="all">
                        <SelectTrigger className="w-full sm:w-[180px]">
                          <SelectValue placeholder="Filter by type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          <SelectItem value="government">Government</SelectItem>
                          <SelectItem value="private">Private</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Refresh
                      </Button>
                    </div>
                  </div>

                  <div className="overflow-auto rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="whitespace-nowrap">Organization ID</TableHead>
                          <TableHead className="whitespace-nowrap">Name</TableHead>
                          <TableHead className="whitespace-nowrap">Type</TableHead>
                          <TableHead className="whitespace-nowrap">Meter Count</TableHead>
                          <TableHead className="whitespace-nowrap">Regions</TableHead>
                          <TableHead className="whitespace-nowrap">Status</TableHead>
                          <TableHead className="whitespace-nowrap">Created</TableHead>
                          <TableHead className="whitespace-nowrap text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {organizations.map((org) => (
                          <TableRow key={org.id}>
                            <TableCell className="font-medium">{org.id}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Building className="h-4 w-4 text-muted-foreground" />
                                {org.name}
                              </div>
                            </TableCell>
                            <TableCell>{org.type}</TableCell>
                            <TableCell>{org.meterCount}</TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-1">
                                {org.regions.map((region) => (
                                  <Badge key={region} variant="outline" className="text-xs">
                                    {region}
                                  </Badge>
                                ))}
                              </div>
                            </TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  org.status === "Active"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                    : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                                }`}
                              >
                                {org.status}
                              </span>
                            </TableCell>
                            <TableCell>{org.createdAt}</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon">
                                <Settings className="h-4 w-4" />
                                <span className="sr-only">Settings</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Organization Meter Visibility</CardTitle>
                  <CardDescription>Configure which meters are visible to each organization</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="org-select">Select Organization</Label>
                        <Select defaultValue="ORG-001">
                          <SelectTrigger id="org-select" className="w-full">
                            <SelectValue placeholder="Select organization" />
                          </SelectTrigger>
                          <SelectContent>
                            {organizations.map((org) => (
                              <SelectItem key={org.id} value={org.id}>
                                {org.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="region-select">Filter by Region</Label>
                        <Select defaultValue="all">
                          <SelectTrigger id="region-select" className="w-full">
                            <SelectValue placeholder="Select region" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Regions</SelectItem>
                            <SelectItem value="riyadh">Riyadh</SelectItem>
                            <SelectItem value="makkah">Makkah</SelectItem>
                            <SelectItem value="eastern">Eastern Province</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="dma-select">Filter by DMA</Label>
                        <Select defaultValue="all">
                          <SelectTrigger id="dma-select" className="w-full">
                            <SelectValue placeholder="Select DMA" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All DMAs</SelectItem>
                            <SelectItem value="DMA-001">Riyadh Central District</SelectItem>
                            <SelectItem value="DMA-002">Makkah Holy Sites</SelectItem>
                            <SelectItem value="DMA-003">Dammam Industrial Zone</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="rounded-md border p-4">
                      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="text-sm font-medium mb-2 sm:mb-0">Meter Visibility Settings</h3>
                        <Button variant="outline" size="sm" className="w-full sm:w-auto">
                          <Plus className="mr-2 h-4 w-4" />
                          Add Meters
                        </Button>
                      </div>

                      <div className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-md border p-3">
                          <div className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 text-primary" />
                            <div>
                              <p className="text-sm font-medium">Riyadh Central District Meters</p>
                              <p className="text-xs text-muted-foreground">78 meters in this group</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch id="riyadh-meters" defaultChecked />
                            <Label htmlFor="riyadh-meters" className="sr-only">
                              Enable Riyadh meters
                            </Label>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-md border p-3">
                          <div className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 text-primary" />
                            <div>
                              <p className="text-sm font-medium">Government Buildings</p>
                              <p className="text-xs text-muted-foreground">42 meters in this group</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch id="gov-meters" defaultChecked />
                            <Label htmlFor="gov-meters" className="sr-only">
                              Enable Government meters
                            </Label>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-md border p-3">
                          <div className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 text-primary" />
                            <div>
                              <p className="text-sm font-medium">Commercial Zone</p>
                              <p className="text-xs text-muted-foreground">35 meters in this group</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch id="commercial-meters" />
                            <Label htmlFor="commercial-meters" className="sr-only">
                              Enable Commercial meters
                            </Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button>Save Changes</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* DMAs Tab */}
            <TabsContent value="dmas" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>District Metered Areas (DMAs)</CardTitle>
                      <CardDescription>Manage and analyze water distribution networks</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Create DMA
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full max-w-sm">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input type="search" placeholder="Search DMAs..." className="w-full pl-8" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Select defaultValue="all">
                        <SelectTrigger className="w-full sm:w-[180px]">
                          <SelectValue placeholder="Filter by region" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Regions</SelectItem>
                          <SelectItem value="riyadh">Riyadh</SelectItem>
                          <SelectItem value="makkah">Makkah</SelectItem>
                          <SelectItem value="eastern">Eastern Province</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Refresh
                      </Button>
                    </div>
                  </div>

                  <div className="overflow-auto rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="whitespace-nowrap">DMA ID</TableHead>
                          <TableHead className="whitespace-nowrap">Name</TableHead>
                          <TableHead className="whitespace-nowrap">Region</TableHead>
                          <TableHead className="whitespace-nowrap">Meter Count</TableHead>
                          <TableHead className="whitespace-nowrap">Inlet/Outlet</TableHead>
                          <TableHead className="whitespace-nowrap">Leakage Index</TableHead>
                          <TableHead className="whitespace-nowrap">Avg. Pressure</TableHead>
                          <TableHead className="whitespace-nowrap">Status</TableHead>
                          <TableHead className="whitespace-nowrap text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {dmas.map((dma) => (
                          <TableRow key={dma.id}>
                            <TableCell className="font-medium">{dma.id}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Layers className="h-4 w-4 text-muted-foreground" />
                                {dma.name}
                              </div>
                            </TableCell>
                            <TableCell>{dma.region}</TableCell>
                            <TableCell>{dma.meterCount}</TableCell>
                            <TableCell>{`${dma.inletMeters}/${dma.outletMeters}`}</TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  dma.leakageIndex === "Very Low"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                    : dma.leakageIndex === "Low"
                                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                                      : dma.leakageIndex === "Medium"
                                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                                }`}
                              >
                                {dma.leakageIndex}
                              </span>
                            </TableCell>
                            <TableCell>{dma.pressureAvg}</TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  dma.status === "Active"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                    : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                                }`}
                              >
                                {dma.status}
                              </span>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon">
                                <Settings className="h-4 w-4" />
                                <span className="sr-only">Settings</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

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
            </TabsContent>

            {/* Permissions Tab */}
            <TabsContent value="permissions" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Access Permissions</CardTitle>
                      <CardDescription>Assign permissions and access levels for organizations</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Create Permission
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full max-w-sm">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input type="search" placeholder="Search permissions..." className="w-full pl-8" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Select defaultValue="all">
                        <SelectTrigger className="w-full sm:w-[180px]">
                          <SelectValue placeholder="Filter by access level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Levels</SelectItem>
                          <SelectItem value="full">Full Access</SelectItem>
                          <SelectItem value="standard">Standard</SelectItem>
                          <SelectItem value="limited">Limited</SelectItem>
                          <SelectItem value="readonly">Read Only</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Refresh
                      </Button>
                    </div>
                  </div>

                  <div className="overflow-auto rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="whitespace-nowrap">Permission ID</TableHead>
                          <TableHead className="whitespace-nowrap">Organization</TableHead>
                          <TableHead className="whitespace-nowrap">Access Level</TableHead>
                          <TableHead className="whitespace-nowrap">DMA Access</TableHead>
                          <TableHead className="whitespace-nowrap">User Count</TableHead>
                          <TableHead className="whitespace-nowrap">Last Modified</TableHead>
                          <TableHead className="whitespace-nowrap text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {permissions.map((perm) => (
                          <TableRow key={perm.id}>
                            <TableCell className="font-medium">{perm.id}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Building className="h-4 w-4 text-muted-foreground" />
                                {perm.organizationName}
                              </div>
                            </TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  perm.accessLevel === "Full Access"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                    : perm.accessLevel === "Standard"
                                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                                      : perm.accessLevel === "Limited"
                                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                                        : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
                                }`}
                              >
                                {perm.accessLevel}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-1">
                                {perm.dmaAccess.map((dma) => (
                                  <Badge key={dma} variant="outline" className="text-xs">
                                    {dma}
                                  </Badge>
                                ))}
                              </div>
                            </TableCell>
                            <TableCell>{perm.userCount}</TableCell>
                            <TableCell>{perm.lastModified}</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon">
                                <Shield className="h-4 w-4" />
                                <span className="sr-only">Edit Permissions</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Permission Configuration</CardTitle>
                  <CardDescription>Configure detailed access permissions for organizations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="org-perm-select">Select Organization</Label>
                        <Select defaultValue="ORG-001">
                          <SelectTrigger id="org-perm-select" className="w-full">
                            <SelectValue placeholder="Select organization" />
                          </SelectTrigger>
                          <SelectContent>
                            {organizations.map((org) => (
                              <SelectItem key={org.id} value={org.id}>
                                {org.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="access-level-select">Access Level</Label>
                        <Select defaultValue="standard">
                          <SelectTrigger id="access-level-select" className="w-full">
                            <SelectValue placeholder="Select access level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="full">Full Access</SelectItem>
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="limited">Limited</SelectItem>
                            <SelectItem value="readonly">Read Only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="rounded-md border p-4">
                      <h3 className="mb-4 text-sm font-medium">Permission Settings</h3>

                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <Label htmlFor="view-meters" className="text-sm">
                              View Meters
                            </Label>
                          </div>
                          <Switch id="view-meters" defaultChecked />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Settings className="h-4 w-4 text-muted-foreground" />
                            <Label htmlFor="configure-meters" className="text-sm">
                              Configure Meters
                            </Label>
                          </div>
                          <Switch id="configure-meters" defaultChecked />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <Label htmlFor="view-reports" className="text-sm">
                              View Reports
                            </Label>
                          </div>
                          <Switch id="view-reports" defaultChecked />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Layers className="h-4 w-4 text-muted-foreground" />
                            <Label htmlFor="manage-dma" className="text-sm">
                              Manage DMAs
                            </Label>
                          </div>
                          <Switch id="manage-dma" />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <Label htmlFor="manage-users" className="text-sm">
                              Manage Users
                            </Label>
                          </div>
                          <Switch id="manage-users" />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-md border p-4">
                      <h3 className="mb-4 text-sm font-medium">DMA Access</h3>

                      <div className="space-y-3">
                        {dmas.map((dma) => (
                          <div
                            key={dma.id}
                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                          >
                            <div className="flex items-center gap-2">
                              <Layers className="h-4 w-4 text-muted-foreground" />
                              <Label htmlFor={`dma-${dma.id}`} className="text-sm">
                                {dma.name}
                              </Label>
                            </div>
                            <Switch id={`dma-${dma.id}`} defaultChecked={dma.id === "DMA-001"} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button>Save Permissions</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="grouping" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Meter Grouping</CardTitle>
                      <CardDescription>Assign multiple meters to DMAs and manage meter groups</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Plus className="mr-2 h-4 w-4" />
                      Create Group
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full max-w-sm">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input type="search" placeholder="Search meters..." className="w-full pl-8" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Select defaultValue="all">
                        <SelectTrigger className="w-full sm:w-[180px]">
                          <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Statuses</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="maintenance">Maintenance</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Refresh
                      </Button>
                    </div>
                  </div>

                  <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Check className="mr-2 h-4 w-4" />
                        Select All
                      </Button>
                      <Button variant="outline" size="sm">
                        Clear Selection
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Select defaultValue="">
                        <SelectTrigger className="w-full sm:w-[220px]">
                          <SelectValue placeholder="Assign to DMA" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="DMA-001">Riyadh Central District</SelectItem>
                          <SelectItem value="DMA-002">Makkah Holy Sites</SelectItem>
                          <SelectItem value="DMA-003">Dammam Industrial Zone</SelectItem>
                          <SelectItem value="DMA-004">Jeddah Coastal Area</SelectItem>
                          <SelectItem value="DMA-005">Tabuk Northern District</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button>Assign</Button>
                    </div>
                  </div>

                  <div className="overflow-auto rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[50px]">
                            <Checkbox id="select-all" />
                          </TableHead>
                          <TableHead className="whitespace-nowrap">Meter ID</TableHead>
                          <TableHead className="whitespace-nowrap">Location</TableHead>
                          <TableHead className="whitespace-nowrap">Type</TableHead>
                          <TableHead className="whitespace-nowrap">Current DMA</TableHead>
                          <TableHead className="whitespace-nowrap">Status</TableHead>
                          <TableHead className="whitespace-nowrap">Last Reading</TableHead>
                          <TableHead className="whitespace-nowrap text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {/* Sample meter data */}
                        {[
                          {
                            id: "M-5432",
                            location: "Riyadh Central, Block 4",
                            type: "Ultrasonic",
                            dma: "DMA-001",
                            status: "Active",
                            lastReading: "2023-12-01 08:30:22",
                          },
                          {
                            id: "M-7890",
                            location: "Makkah East, Zone 2",
                            type: "Electromagnetic",
                            dma: "DMA-002",
                            status: "Active",
                            lastReading: "2023-12-01 10:22:18",
                          },
                          {
                            id: "M-9012",
                            location: "Dammam Industrial, Sector 5",
                            type: "Mechanical",
                            dma: "DMA-003",
                            status: "Inactive",
                            lastReading: "2023-12-01 12:45:10",
                          },
                          {
                            id: "M-2345",
                            location: "Jeddah Coastal, Area 3",
                            type: "Ultrasonic",
                            dma: "DMA-004",
                            status: "Active",
                            lastReading: "2023-12-01 14:20:40",
                          },
                          {
                            id: "M-4567",
                            location: "Tabuk North, District 1",
                            type: "Electromagnetic",
                            dma: "DMA-005",
                            status: "Maintenance",
                            lastReading: "2023-12-01 16:05:12",
                          },
                        ].map((meter) => (
                          <TableRow key={meter.id}>
                            <TableCell>
                              <Checkbox id={`select-${meter.id}`} />
                            </TableCell>
                            <TableCell>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="link"
                                      className="p-0 h-auto font-normal flex items-center gap-1"
                                      onClick={() => (window.location.href = `/meter-management?meterId=${meter.id}`)}
                                    >
                                      <Link className="h-3.5 w-3.5 mr-1" />
                                      {meter.id}
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>View meter details</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </TableCell>
                            <TableCell>{meter.location}</TableCell>
                            <TableCell>{meter.type}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {meter.dma}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  meter.status === "Active"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                    : meter.status === "Inactive"
                                      ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                                      : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                                }`}
                              >
                                {meter.status}
                              </span>
                            </TableCell>
                            <TableCell>{meter.lastReading}</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon">
                                <Settings className="h-4 w-4" />
                                <span className="sr-only">Settings</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Existing Meter Groups</CardTitle>
                  <CardDescription>View and manage existing meter groups</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Riyadh Government Buildings",
                        dma: "DMA-001",
                        meterCount: 42,
                        lastUpdated: "2023-11-15",
                      },
                      {
                        name: "Makkah Holy Sites Meters",
                        dma: "DMA-002",
                        meterCount: 65,
                        lastUpdated: "2023-11-20",
                      },
                      {
                        name: "Dammam Industrial Meters",
                        dma: "DMA-003",
                        meterCount: 38,
                        lastUpdated: "2023-11-25",
                      },
                    ].map((group) => (
                      <div
                        key={group.name}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-md border p-4"
                      >
                        <div>
                          <h3 className="font-medium">{group.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {group.dma}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{group.meterCount} meters</span>
                            <span className="text-xs text-muted-foreground">Last updated: {group.lastUpdated}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-2 sm:mt-0">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-500 hover:text-red-600">
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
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

