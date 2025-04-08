"use client"

import { useState } from "react"
import {
  Database,
  HardDrive,
  RefreshCw,
  Save,
  Server,
  Settings,
  Plus,
  Search,
  Download,
  Upload,
  Lock,
  Eye,
  RotateCw,
  Trash,
  ChevronDown,
  Key,
  Clock,
} from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function SystemAdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [timeRange, setTimeRange] = useState("7d")
  const [backupFilter, setBackupFilter] = useState("all")
  const [logFilter, setLogFilter] = useState("all")

  // Mock data for system logs
  const systemLogs = [
    {
      id: 1,
      timestamp: "2023-12-10 14:32:45",
      level: "ERROR",
      source: "Database Server",
      message: "Connection timeout after 30s",
      user: "system",
    },
    {
      id: 2,
      timestamp: "2023-12-10 14:30:12",
      level: "INFO",
      source: "Auth Service",
      message: "User login successful",
      user: "admin",
    },
    {
      id: 3,
      timestamp: "2023-12-10 14:28:55",
      level: "WARNING",
      source: "Application Server",
      message: "High memory usage detected (85%)",
      user: "system",
    },
    {
      id: 4,
      timestamp: "2023-12-10 14:25:33",
      level: "INFO",
      source: "Backup Service",
      message: "Daily backup completed successfully",
      user: "system",
    },
    {
      id: 5,
      timestamp: "2023-12-10 14:20:18",
      level: "ERROR",
      source: "Network Service",
      message: "Failed to connect to remote endpoint",
      user: "system",
    },
    {
      id: 6,
      timestamp: "2023-12-10 14:15:42",
      level: "INFO",
      source: "Auth Service",
      message: "User logout",
      user: "operator1",
    },
    {
      id: 7,
      timestamp: "2023-12-10 14:10:09",
      level: "WARNING",
      source: "Storage Server",
      message: "Disk space below 20% threshold",
      user: "system",
    },
    {
      id: 8,
      timestamp: "2023-12-10 14:05:51",
      level: "INFO",
      source: "System Settings",
      message: "Configuration updated",
      user: "admin",
    },
  ]

  // Mock data for backups
  const backups = [
    {
      id: 1,
      name: "Full System Backup",
      date: "2023-12-10",
      time: "01:00 AM",
      size: "4.2 GB",
      status: "Completed",
      type: "Automated",
    },
    {
      id: 2,
      name: "Database Backup",
      date: "2023-12-09",
      time: "01:00 AM",
      size: "1.8 GB",
      status: "Completed",
      type: "Automated",
    },
    {
      id: 3,
      name: "Configuration Backup",
      date: "2023-12-08",
      time: "10:15 AM",
      size: "245 MB",
      status: "Completed",
      type: "Manual",
    },
    {
      id: 4,
      name: "Full System Backup",
      date: "2023-12-08",
      time: "01:00 AM",
      size: "4.1 GB",
      status: "Completed",
      type: "Automated",
    },
    {
      id: 5,
      name: "Database Backup",
      date: "2023-12-07",
      time: "01:00 AM",
      size: "1.7 GB",
      status: "Completed",
      type: "Automated",
    },
    {
      id: 6,
      name: "Emergency Backup",
      date: "2023-12-06",
      time: "03:45 PM",
      size: "4.3 GB",
      status: "Completed",
      type: "Manual",
    },
  ]

  // Mock data for security events
  const securityEvents = [
    {
      id: 1,
      timestamp: "2023-12-10 15:42:18",
      event: "Failed login attempt",
      user: "unknown",
      ip: "192.168.1.105",
      severity: "Medium",
    },
    {
      id: 2,
      timestamp: "2023-12-10 14:30:12",
      event: "User account locked",
      user: "operator2",
      ip: "192.168.1.56",
      severity: "Medium",
    },
    {
      id: 3,
      timestamp: "2023-12-10 13:15:45",
      event: "Permission changes",
      user: "admin",
      ip: "192.168.1.10",
      severity: "Low",
    },
    {
      id: 4,
      timestamp: "2023-12-10 12:05:33",
      event: "New user created",
      user: "admin",
      ip: "192.168.1.10",
      severity: "Low",
    },
    {
      id: 5,
      timestamp: "2023-12-10 10:42:18",
      event: "Multiple failed login attempts",
      user: "unknown",
      ip: "203.0.113.42",
      severity: "High",
    },
    {
      id: 6,
      timestamp: "2023-12-09 23:18:05",
      event: "Unusual access pattern detected",
      user: "operator1",
      ip: "192.168.1.45",
      severity: "Medium",
    },
  ]

  // Filter logs based on search query and filter
  const filteredLogs = systemLogs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase())

    if (logFilter === "all") return matchesSearch
    if (logFilter === "error") return matchesSearch && log.level === "ERROR"
    if (logFilter === "warning") return matchesSearch && log.level === "WARNING"
    if (logFilter === "info") return matchesSearch && log.level === "INFO"

    return matchesSearch
  })

  // Filter backups based on search query and filter
  const filteredBackups = backups.filter((backup) => {
    const matchesSearch = backup.name.toLowerCase().includes(searchQuery.toLowerCase())

    if (backupFilter === "all") return matchesSearch
    if (backupFilter === "automated") return matchesSearch && backup.type === "Automated"
    if (backupFilter === "manual") return matchesSearch && backup.type === "Manual"

    return matchesSearch
  })

  return (
    <>
      <MainNav />
      <div className="flex flex-1">
        <Sidebar className={sidebarOpen ? "" : "hidden"} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "System Administration", href: "/system-admin" }]} />
            <div className="flex items-center">
              <Settings className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">System Administration</h1>
            </div>
          </div>

          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="overview">System Overview</TabsTrigger>
              <TabsTrigger value="settings">System Settings</TabsTrigger>
              <TabsTrigger value="backup">Backup & Recovery</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="logs">System Logs</TabsTrigger>
              <TabsTrigger value="decryption">Decryption Key</TabsTrigger>
            </TabsList>

            {/* System Overview Tab */}
            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">System Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-green-500"></div>
                        <span className="text-sm font-medium">Operational</span>
                      </div>
                      <span className="text-2xl font-bold">100%</span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">All systems running normally</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">CPU Usage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">42%</div>
                    <div className="mt-2">
                      <Progress value={42} className="h-2" />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">Normal load</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Memory Usage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">68%</div>
                    <div className="mt-2">
                      <Progress value={68} className="h-2" />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">16.3 GB of 24 GB used</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Storage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">34%</div>
                    <div className="mt-2">
                      <Progress value={34} className="h-2" />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">1.2 TB of 3.5 TB used</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Server Status</CardTitle>
                    <CardDescription>Current status of system servers</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border p-3">
                        <div className="flex items-center gap-3">
                          <Server className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm font-medium">Application Server</p>
                            <p className="text-xs text-muted-foreground">Primary</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-green-500"></div>
                          <span className="text-sm">Online</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border p-3">
                        <div className="flex items-center gap-3">
                          <Database className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm font-medium">Database Server</p>
                            <p className="text-xs text-muted-foreground">Primary</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-green-500"></div>
                          <span className="text-sm">Online</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border p-3">
                        <div className="flex items-center gap-3">
                          <HardDrive className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm font-medium">Storage Server</p>
                            <p className="text-xs text-muted-foreground">Primary</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-green-500"></div>
                          <span className="text-sm">Online</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border p-3">
                        <div className="flex items-center gap-3">
                          <Server className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm font-medium">Backup Server</p>
                            <p className="text-xs text-muted-foreground">Secondary</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-green-500"></div>
                          <span className="text-sm">Online</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>System Maintenance</CardTitle>
                    <CardDescription>Scheduled maintenance and updates</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="rounded-lg border p-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium">Database Optimization</h3>
                          <span className="text-xs text-muted-foreground">Scheduled</span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">Dec 15, 2023 - 01:00 AM</p>
                        <div className="mt-3 flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <RefreshCw className="mr-2 h-3 w-3" />
                            Reschedule
                          </Button>
                          <Button variant="outline" size="sm">
                            Cancel
                          </Button>
                        </div>
                      </div>

                      <div className="rounded-lg border p-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium">System Update</h3>
                          <span className="text-xs text-muted-foreground">Pending</span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">Dec 20, 2023 - 02:00 AM</p>
                        <div className="mt-3 flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <RefreshCw className="mr-2 h-3 w-3" />
                            Reschedule
                          </Button>
                          <Button variant="outline" size="sm">
                            Cancel
                          </Button>
                        </div>
                      </div>

                      <div className="mt-4 flex justify-end">
                        <Button>
                          <Plus className="mr-2 h-4 w-4" />
                          Schedule Maintenance
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* System Settings Tab */}
            <TabsContent value="settings" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Search settings..."
                    className="w-[250px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Button variant="outline" size="sm">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
                <Button>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Basic system configuration</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="system-name">System Name</Label>
                      <Input id="system-name" defaultValue="HES Water Management System" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Default Timezone</Label>
                      <Select defaultValue="asia-riyadh">
                        <SelectTrigger id="timezone">
                          <SelectValue placeholder="Select timezone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="asia-riyadh">Asia/Riyadh (GMT+3)</SelectItem>
                          <SelectItem value="utc">UTC</SelectItem>
                          <SelectItem value="europe-london">Europe/London (GMT)</SelectItem>
                          <SelectItem value="america-newyork">America/New York (GMT-5)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date-format">Date Format</Label>
                      <Select defaultValue="dd-mm-yyyy">
                        <SelectTrigger id="date-format">
                          <SelectValue placeholder="Select date format" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dd-mm-yyyy">DD-MM-YYYY</SelectItem>
                          <SelectItem value="mm-dd-yyyy">MM-DD-YYYY</SelectItem>
                          <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                      <Switch id="maintenance-mode" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Notification Settings</CardTitle>
                    <CardDescription>Configure system notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="email-alerts" />
                      <Label htmlFor="email-alerts">Email Alerts</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="sms-alerts" defaultChecked />
                      <Label htmlFor="sms-alerts">SMS Alerts</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="system-notifications" defaultChecked />
                      <Label htmlFor="system-notifications">System Notifications</Label>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="alert-threshold">Alert Threshold</Label>
                      <Select defaultValue="medium">
                        <SelectTrigger id="alert-threshold">
                          <SelectValue placeholder="Select threshold" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low (All alerts)</SelectItem>
                          <SelectItem value="medium">Medium (Warning & Critical)</SelectItem>
                          <SelectItem value="high">High (Critical only)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Settings</CardTitle>
                    <CardDescription>System performance configuration</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="cache-duration">Cache Duration</Label>
                      <Select defaultValue="30min">
                        <SelectTrigger id="cache-duration">
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15min">15 minutes</SelectItem>
                          <SelectItem value="30min">30 minutes</SelectItem>
                          <SelectItem value="1hour">1 hour</SelectItem>
                          <SelectItem value="4hours">4 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="data-retention">Data Retention Period</Label>
                      <Select defaultValue="1year">
                        <SelectTrigger id="data-retention">
                          <SelectValue placeholder="Select period" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3months">3 months</SelectItem>
                          <SelectItem value="6months">6 months</SelectItem>
                          <SelectItem value="1year">1 year</SelectItem>
                          <SelectItem value="3years">3 years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="auto-optimization">Auto Optimization</Label>
                      <Switch id="auto-optimization" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="debug-mode">Debug Mode</Label>
                      <Switch id="debug-mode" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Integration Settings</CardTitle>
                  <CardDescription>Configure external system integrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Integration</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Sync</TableHead>
                        <TableHead>API Key</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Billing System</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            Active
                          </Badge>
                        </TableCell>
                        <TableCell>10 Dec 2023, 10:30 AM</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <span className="text-muted-foreground">••••••••••••</span>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Weather Service</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            Active
                          </Badge>
                        </TableCell>
                        <TableCell>10 Dec 2023, 09:15 AM</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <span className="text-muted-foreground">••••••••••••</span>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">GIS System</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                            Needs Attention
                          </Badge>
                        </TableCell>
                        <TableCell>09 Dec 2023, 02:45 PM</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <span className="text-muted-foreground">••••••••••••</span>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">SMS Gateway</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                            Inactive
                          </Badge>
                        </TableCell>
                        <TableCell>Never</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <span className="text-muted-foreground">Not configured</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refresh Status
                  </Button>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Integration
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Backup & Recovery Tab */}
            <TabsContent value="backup" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Search backups..."
                    className="w-[250px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Select value={backupFilter} onValueChange={setBackupFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Backups</SelectItem>
                      <SelectItem value="automated">Automated</SelectItem>
                      <SelectItem value="manual">Manual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex space-x-2">
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Create Backup
                  </Button>
                  <Button variant="outline">
                    <Upload className="mr-2 h-4 w-4" />
                    Restore
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Backups</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">24</div>
                    <p className="mt-2 text-xs text-muted-foreground">Last 30 days</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Automated Backups</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">18</div>
                    <p className="mt-2 text-xs text-muted-foreground">Running daily at 01:00 AM</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Manual Backups</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">6</div>
                    <p className="mt-2 text-xs text-muted-foreground">Created by administrators</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">16.4 GB</div>
                    <div className="mt-2">
                      <Progress value={32} className="h-2" />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">32% of allocated space</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Backup History</CardTitle>
                  <CardDescription>List of system backups</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Size</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBackups.map((backup) => (
                        <TableRow key={backup.id}>
                          <TableCell className="font-medium">{backup.name}</TableCell>
                          <TableCell>{backup.date}</TableCell>
                          <TableCell>{backup.time}</TableCell>
                          <TableCell>{backup.size}</TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                backup.type === "Automated"
                                  ? "bg-blue-50 text-blue-700 border-blue-200"
                                  : "bg-purple-50 text-purple-700 border-purple-200"
                              }
                            >
                              {backup.type}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                              {backup.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <ChevronDown className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Download className="mr-2 h-4 w-4" />
                                  Download
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Upload className="mr-2 h-4 w-4" />
                                  Restore
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">
                                  <Trash className="mr-2 h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <div className="text-sm text-muted-foreground">
                    Showing {filteredBackups.length} of {backups.length} backups
                  </div>
                  <Button variant="outline" size="sm">
                    <RotateCw className="mr-2 h-4 w-4" />
                    Refresh
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Backup Schedule</CardTitle>
                  <CardDescription>Configure automated backup schedule</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="backup-frequency">Backup Frequency</Label>
                      <Select defaultValue="daily">
                        <SelectTrigger id="backup-frequency">
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hourly">Hourly</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="backup-time">Backup Time</Label>
                      <Select defaultValue="1am">
                        <SelectTrigger id="backup-time">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12am">12:00 AM</SelectItem>
                          <SelectItem value="1am">01:00 AM</SelectItem>
                          <SelectItem value="2am">02:00 AM</SelectItem>
                          <SelectItem value="3am">03:00 AM</SelectItem>
                          <SelectItem value="4am">04:00 AM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Backup Type</Label>
                    <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="full-backup" defaultChecked />
                        <Label htmlFor="full-backup">Full System Backup</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="db-backup" defaultChecked />
                        <Label htmlFor="db-backup">Database Only</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="config-backup" defaultChecked />
                        <Label htmlFor="config-backup">Configuration Only</Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Retention Policy</Label>
                    <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="retention-count">Keep Last</Label>
                        <Select defaultValue="10">
                          <SelectTrigger id="retention-count">
                            <SelectValue placeholder="Select count" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="5">5 backups</SelectItem>
                            <SelectItem value="10">10 backups</SelectItem>
                            <SelectItem value="20">20 backups</SelectItem>
                            <SelectItem value="30">30 backups</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="retention-days">Delete After</Label>
                        <Select defaultValue="30">
                          <SelectTrigger id="retention-days">
                            <SelectValue placeholder="Select days" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="7">7 days</SelectItem>
                            <SelectItem value="14">14 days</SelectItem>
                            <SelectItem value="30">30 days</SelectItem>
                            <SelectItem value="90">90 days</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button>Save Schedule</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-4">
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Security Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-green-500"></div>
                        <span className="text-sm font-medium">Secure</span>
                      </div>
                      <span className="text-2xl font-bold">92%</span>
                    </div>
                    <div className="mt-2">
                      <Progress value={92} className="h-2" />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">2 recommendations to improve</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Failed Login Attempts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="mt-2 text-xs text-muted-foreground">Last 24 hours</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Password Expiry</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">3</div>
                    <p className="mt-2 text-xs text-muted-foreground">Users with expiring passwords</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">18</div>
                    <p className="mt-2 text-xs text-muted-foreground">Across 12 users</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Security Events</CardTitle>
                    <CardDescription>Recent security-related events</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Event</TableHead>
                          <TableHead>User</TableHead>
                          <TableHead>Time</TableHead>
                          <TableHead>Severity</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {securityEvents.map((event) => (
                          <TableRow key={event.id}>
                            <TableCell className="font-medium">{event.event}</TableCell>
                            <TableCell>{event.user}</TableCell>
                            <TableCell>{event.timestamp.split(" ")[1]}</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={
                                  event.severity === "High"
                                    ? "bg-red-50 text-red-700 border-red-200"
                                    : event.severity === "Medium"
                                      ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                      : "bg-blue-50 text-blue-700 border-blue-200"
                                }
                              >
                                {event.severity}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <Button variant="outline" size="sm">
                      View All Events
                    </Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>Configure system security options</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="password-policy">Password Policy</Label>
                      <Select defaultValue="strong">
                        <SelectTrigger id="password-policy">
                          <SelectValue placeholder="Select policy" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="basic">Basic (8+ characters)</SelectItem>
                          <SelectItem value="standard">Standard (8+ chars, mixed case)</SelectItem>
                          <SelectItem value="strong">Strong (8+ chars, mixed case, numbers, symbols)</SelectItem>
                          <SelectItem value="custom">Custom Policy</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password-expiry">Password Expiry</Label>
                      <Select defaultValue="90days">
                        <SelectTrigger id="password-expiry">
                          <SelectValue placeholder="Select expiry period" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30days">30 days</SelectItem>
                          <SelectItem value="60days">60 days</SelectItem>
                          <SelectItem value="90days">90 days</SelectItem>
                          <SelectItem value="never">Never</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="session-timeout">Session Timeout</Label>
                      <Select defaultValue="30min">
                        <SelectTrigger id="session-timeout">
                          <SelectValue placeholder="Select timeout" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15min">15 minutes</SelectItem>
                          <SelectItem value="30min">30 minutes</SelectItem>
                          <SelectItem value="1hour">1 hour</SelectItem>
                          <SelectItem value="4hours">4 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="two-factor">Two-Factor Authentication</Label>
                      <Switch id="two-factor" defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="ip-restriction">IP Restriction</Label>
                      <Switch id="ip-restriction" />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="account-lockout">Account Lockout After Failed Attempts</Label>
                      <Switch id="account-lockout" defaultChecked />
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <Button>Save Security Settings</Button>
                  </CardFooter>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>SSL/TLS Configuration</CardTitle>
                  <CardDescription>Manage secure connection settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <Lock className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="text-sm font-medium">SSL Certificate</p>
                        <p className="text-xs text-muted-foreground">hes-water-management.example.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Valid
                      </Badge>
                      <span className="text-sm">Expires in 245 days</span>
                    </div>
                  </div>

                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="tls-version">Minimum TLS Version</Label>
                      <Select defaultValue="tls12">
                        <SelectTrigger id="tls-version">
                          <SelectValue placeholder="Select version" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tls10">TLS 1.0 (Not Recommended)</SelectItem>
                          <SelectItem value="tls11">TLS 1.1 (Not Recommended)</SelectItem>
                          <SelectItem value="tls12">TLS 1.2</SelectItem>
                          <SelectItem value="tls13">TLS 1.3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cipher-suites">Cipher Suites</Label>
                      <Select defaultValue="strong">
                        <SelectTrigger id="cipher-suites">
                          <SelectValue placeholder="Select cipher suites" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="compatible">Compatible (Broader Support)</SelectItem>
                          <SelectItem value="recommended">Recommended</SelectItem>
                          <SelectItem value="strong">Strong (Most Secure)</SelectItem>
                          <SelectItem value="custom">Custom Configuration</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="hsts">HTTP Strict Transport Security (HSTS)</Label>
                    <Switch id="hsts" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="auto-renew">Auto-renew Certificate</Label>
                    <Switch id="auto-renew" defaultChecked />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload New Certificate
                  </Button>
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Configuration
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* System Logs Tab */}
            <TabsContent value="logs" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Search logs..."
                    className="w-[250px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Select value={logFilter} onValueChange={setLogFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="error">Error</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                      <SelectItem value="info">Info</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={timeRange} onValueChange={setTimeRange}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Time range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1d">Last 24 hours</SelectItem>
                      <SelectItem value="7d">Last 7 days</SelectItem>
                      <SelectItem value="30d">Last 30 days</SelectItem>
                      <SelectItem value="custom">Custom range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Logs
                  </Button>
                  <Button variant="outline">
                    <RotateCw className="mr-2 h-4 w-4" />
                    Refresh
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Log Entries</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1,248</div>
                    <p className="mt-2 text-xs text-muted-foreground">Last 7 days</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Error Logs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">24</div>
                    <p className="mt-2 text-xs text-muted-foreground">Last 7 days</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Warning Logs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-600">86</div>
                    <p className="mt-2 text-xs text-muted-foreground">Last 7 days</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Info Logs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">1,138</div>
                    <p className="mt-2 text-xs text-muted-foreground">Last 7 days</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>System Logs</CardTitle>
                  <CardDescription>View and analyze system logs</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Timestamp</TableHead>
                        <TableHead>Level</TableHead>
                        <TableHead>Source</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead>User</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredLogs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell className="font-mono text-xs">{log.timestamp}</TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                log.level === "ERROR"
                                  ? "bg-red-50 text-red-700 border-red-200"
                                  : log.level === "WARNING"
                                    ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                    : "bg-blue-50 text-blue-700 border-blue-200"
                              }
                            >
                              {log.level}
                            </Badge>
                          </TableCell>
                          <TableCell>{log.source}</TableCell>
                          <TableCell className="max-w-md truncate">{log.message}</TableCell>
                          <TableCell>{log.user}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <div className="text-sm text-muted-foreground">
                    Showing {filteredLogs.length} of {systemLogs.length} log entries
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" disabled>
                      Previous
                    </Button>
                    <Button variant="outline" size="sm">
                      Next
                    </Button>
                  </div>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Log Settings</CardTitle>
                  <CardDescription>Configure system logging options</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="log-level">Default Log Level</Label>
                      <Select defaultValue="info">
                        <SelectTrigger id="log-level">
                          <SelectValue placeholder="Select log level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="debug">Debug (Most Verbose)</SelectItem>
                          <SelectItem value="info">Info</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="error">Error</SelectItem>
                          <SelectItem value="critical">Critical (Least Verbose)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="log-retention">Log Retention Period</Label>
                      <Select defaultValue="90days">
                        <SelectTrigger id="log-retention">
                          <SelectValue placeholder="Select retention period" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30days">30 days</SelectItem>
                          <SelectItem value="60days">60 days</SelectItem>
                          <SelectItem value="90days">90 days</SelectItem>
                          <SelectItem value="180days">180 days</SelectItem>
                          <SelectItem value="1year">1 year</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Log Categories</Label>
                    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="log-system" defaultChecked />
                        <Label htmlFor="log-system">System Events</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="log-auth" defaultChecked />
                        <Label htmlFor="log-auth">Authentication</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="log-database" defaultChecked />
                        <Label htmlFor="log-database">Database Operations</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="log-api" defaultChecked />
                        <Label htmlFor="log-api">API Requests</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="log-user" defaultChecked />
                        <Label htmlFor="log-user">User Actions</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="log-performance" />
                        <Label htmlFor="log-performance">Performance Metrics</Label>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="external-logging">External Logging Service</Label>
                    <Switch id="external-logging" />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="log-rotation">Automatic Log Rotation</Label>
                    <Switch id="log-rotation" defaultChecked />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button>Save Log Settings</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Decryption Key Tab */}
            <TabsContent value="decryption" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Meter Decryption Keys</CardTitle>
                  <CardDescription>Manage keys to decrypt data from smart meters</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 p-4 rounded-md mb-6">
                    <div className="flex items-start">
                      <Lock className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Security Warning</h4>
                        <p className="text-sm">
                          Decryption keys provide access to sensitive meter data. Only authorized personnel should have
                          access to these keys. All key usage is logged and audited. Improper use may result in security
                          breaches and compliance violations.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
                    <div>
                      <h3 className="text-lg font-medium mb-4">Active Decryption Keys</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between rounded-lg border p-3">
                          <div className="flex items-center gap-3">
                            <Key className="h-5 w-5 text-primary" />
                            <div>
                              <p className="text-sm font-medium">Primary Production Key</p>
                              <p className="text-xs text-muted-foreground">Last used: 10 minutes ago</p>
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900 dark:text-green-300 dark:border-green-800"
                          >
                            Active
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between rounded-lg border p-3">
                          <div className="flex items-center gap-3">
                            <Key className="h-5 w-5 text-primary" />
                            <div>
                              <p className="text-sm font-medium">Backup Production Key</p>
                              <p className="text-xs text-muted-foreground">Last used: 2 days ago</p>
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:border-blue-800"
                          >
                            Backup
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between rounded-lg border p-3">
                          <div className="flex items-center gap-3">
                            <Key className="h-5 w-5 text-primary" />
                            <div>
                              <p className="text-sm font-medium">Testing Environment Key</p>
                              <p className="text-xs text-muted-foreground">Last used: 5 hours ago</p>
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className="bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900 dark:text-purple-300 dark:border-purple-800"
                          >
                            Testing
                          </Badge>
                        </div>
                      </div>

                      <div className="mt-6">
                        <h4 className="text-sm font-medium mb-2">Key Rotation Schedule</h4>
                        <div className="rounded-lg border p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm">Primary Key Rotation</span>
                            <span className="text-sm font-medium">Every 90 days</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Next Scheduled Rotation</span>
                            <span className="text-sm font-medium">Jan 15, 2024</span>
                          </div>
                          <div className="mt-3">
                            <Progress value={65} className="h-2" />
                            <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                              <span>65% complete</span>
                              <span>25 days remaining</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-4">Enter Decryption Key</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="key-type">Key Type</Label>
                          <Select defaultValue="aes256">
                            <SelectTrigger id="key-type">
                              <SelectValue placeholder="Select key type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="aes256">AES-256</SelectItem>
                              <SelectItem value="aes192">AES-192</SelectItem>
                              <SelectItem value="aes128">AES-128</SelectItem>
                              <SelectItem value="rsa2048">RSA-2048</SelectItem>
                              <SelectItem value="rsa4096">RSA-4096</SelectItem>
                              <SelectItem value="custom">Custom</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="key-name">Key Name</Label>
                          <Input id="key-name" placeholder="Enter a name for this key" />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="key-value">Decryption Key</Label>
                          <div className="relative">
                            <Input
                              id="key-value"
                              type="password"
                              placeholder="Enter decryption key"
                              className="pr-10"
                            />
                            <Button variant="ghost" size="icon" className="absolute right-0 top-0 h-full">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Enter the full decryption key or upload a key file
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <Button variant="outline">
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Key File
                          </Button>
                          <Button>
                            <Save className="mr-2 h-4 w-4" />
                            Save Key
                          </Button>
                        </div>

                        <div className="mt-6 space-y-2">
                          <Label htmlFor="key-scope">Key Scope</Label>
                          <Select defaultValue="all">
                            <SelectTrigger id="key-scope">
                              <SelectValue placeholder="Select key scope" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Meters</SelectItem>
                              <SelectItem value="region">By Region</SelectItem>
                              <SelectItem value="city">By City</SelectItem>
                              <SelectItem value="district">By District</SelectItem>
                              <SelectItem value="type">By Meter Type</SelectItem>
                              <SelectItem value="custom">Custom Selection</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-lg font-medium mb-4">Encrypted Data Fields</h3>
                    <div className="rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Field Name</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Encryption Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Consumption Data</TableCell>
                            <TableCell>Hourly water consumption readings</TableCell>
                            <TableCell>AES-256</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900 dark:text-green-300 dark:border-green-800"
                              >
                                Decrypted
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Flow Rate</TableCell>
                            <TableCell>Real-time flow rate measurements</TableCell>
                            <TableCell>AES-256</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900 dark:text-green-300 dark:border-green-800"
                              >
                                Decrypted
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Meter Configuration</TableCell>
                            <TableCell>Device configuration parameters</TableCell>
                            <TableCell>RSA-2048</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="bg-red-50 text-red-700 border-red-200 dark:bg-red-900 dark:text-red-300 dark:border-red-800"
                              >
                                Encrypted
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <Lock className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Firmware Hash</TableCell>
                            <TableCell>Cryptographic hash of firmware</TableCell>
                            <TableCell>SHA-256</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-300 dark:border-yellow-800"
                              >
                                Partial
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Tamper Log</TableCell>
                            <TableCell>Security event logs from meter</TableCell>
                            <TableCell>AES-256</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900 dark:text-green-300 dark:border-green-800"
                              >
                                Decrypted
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  <div className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Key Usage Audit Log</CardTitle>
                        <CardDescription>Recent decryption key usage events</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex gap-4">
                            <div className="relative mt-1">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-background">
                                <Key className="h-4 w-4" />
                              </div>
                              <div className="absolute left-4 top-8 h-full w-px bg-border"></div>
                            </div>
                            <div className="space-y-1 pb-4">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">Primary Key Used</span>
                                <Badge variant="outline" className="text-xs">
                                  <Clock className="mr-1 h-3 w-3" />
                                  10 minutes ago
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Decrypted consumption data for Central Region
                              </p>
                              <p className="text-xs text-muted-foreground">By Ahmed Khalid from 192.168.1.100</p>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <div className="relative mt-1">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-background">
                                <RefreshCw className="h-4 w-4" />
                              </div>
                              <div className="absolute left-4 top-8 h-full w-px bg-border"></div>
                            </div>
                            <div className="space-y-1 pb-4">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">Key Rotation Initiated</span>
                                <Badge variant="outline" className="text-xs">
                                  <Clock className="mr-1 h-3 w-3" />2 hours ago
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Scheduled rotation of Testing Environment Key
                              </p>
                              <p className="text-xs text-muted-foreground">By System from 192.168.1.1</p>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <div className="relative mt-1">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-background">
                                <Key className="h-4 w-4" />
                              </div>
                              <div className="absolute left-4 top-8 h-full w-px bg-border"></div>
                            </div>
                            <div className="space-y-1 pb-4">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">Backup Key Used</span>
                                <Badge variant="outline" className="text-xs">
                                  <Clock className="mr-1 h-3 w-3" />5 hours ago
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Decrypted tamper logs for Eastern Region meters
                              </p>
                              <p className="text-xs text-muted-foreground">By Abdullah Waleed from 192.168.1.101</p>
                            </div>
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

