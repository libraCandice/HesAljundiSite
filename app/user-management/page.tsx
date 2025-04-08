"use client"

import { useState } from "react"
import {
  Users,
  RefreshCw,
  Search,
  Plus,
  UserCog,
  Shield,
  Key,
  User,
  UserPlus,
  Building,
  Lock,
  Calendar,
  CheckCircle,
  XCircle,
  FileText,
  Download,
  Clock,
  Wrench,
  BarChart3,
  HardDrive,
  Settings,
  Save,
  ZoomIn,
  ZoomOut,
  Printer,
  Database,
  Gauge,
  Droplet,
  Terminal,
  Network,
  ClipboardList,
  Bell,
  Smartphone,
} from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"

// Enhanced mock data for users
const users = [
  {
    id: "U-1001",
    name: "Ahmed Khalid",
    email: "ahmed.k@hes-system.com",
    role: "Administrator",
    department: "IT",
    status: "Active",
    lastLogin: "2023-12-01 08:30:22",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "U-1002",
    name: "Mohammed Ali",
    email: "mohammed.a@hes-system.com",
    role: "Manager",
    department: "Operations",
    status: "Active",
    lastLogin: "2023-12-01 09:15:45",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "U-1003",
    name: "Khalid Saeed",
    email: "khalid.s@hes-system.com",
    role: "Technician",
    department: "Field Services",
    status: "Active",
    lastLogin: "2023-12-01 10:22:18",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "U-1004",
    name: "Fahad Mohammed",
    email: "fahad.m@hes-system.com",
    role: "Analyst",
    department: "Data Analysis",
    status: "Inactive",
    lastLogin: "2023-11-25 11:05:33",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "U-1005",
    name: "Ali Hassan",
    email: "ali.h@hes-system.com",
    role: "Manager",
    department: "Customer Service",
    status: "Active",
    lastLogin: "2023-12-01 12:45:10",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "U-1006",
    name: "Omar Jamal",
    email: "omar.j@hes-system.com",
    role: "Technician",
    department: "Field Services",
    status: "Active",
    lastLogin: "2023-12-01 13:30:55",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "U-1007",
    name: "Saad Tariq",
    email: "saad.t@hes-system.com",
    role: "Analyst",
    department: "Data Analysis",
    status: "Active",
    lastLogin: "2023-12-01 14:20:40",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "U-1008",
    name: "Nasser Rashid",
    email: "nasser.r@hes-system.com",
    role: "Technician",
    department: "Field Services",
    status: "Inactive",
    lastLogin: "2023-11-20 15:10:25",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "U-1009",
    name: "Abdullah Waleed",
    email: "abdullah.w@hes-system.com",
    role: "Administrator",
    department: "IT",
    status: "Active",
    lastLogin: "2023-12-01 16:05:12",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "U-1010",
    name: "Ibrahim Qasim",
    email: "ibrahim.q@hes-system.com",
    role: "Manager",
    department: "Operations",
    status: "Active",
    lastLogin: "2023-12-01 17:30:08",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

// Mock data for roles
const roles = [
  {
    id: "R-001",
    name: "Administrator",
    description: "Full system access with all permissions",
    userCount: 2,
    permissions: 42,
    lastModified: "2023-11-15",
  },
  {
    id: "R-002",
    name: "Manager",
    description: "Department management and reporting access",
    userCount: 3,
    permissions: 35,
    lastModified: "2023-11-20",
  },
  {
    id: "R-003",
    name: "Technician",
    description: "Field service and meter management access",
    userCount: 3,
    permissions: 28,
    lastModified: "2023-11-25",
  },
  {
    id: "R-004",
    name: "Analyst",
    description: "Data analysis and reporting access",
    userCount: 2,
    permissions: 24,
    lastModified: "2023-11-28",
  },
  {
    id: "R-005",
    name: "Viewer",
    description: "Read-only access to system data",
    userCount: 0,
    permissions: 15,
    lastModified: "2023-11-30",
  },
]

// Mock data for departments
const departments = [
  {
    id: "D-001",
    name: "IT",
    description: "Information Technology",
    userCount: 2,
    manager: "Ahmed Khalid",
    createdAt: "2023-01-15",
  },
  {
    id: "D-002",
    name: "Operations",
    description: "Operations Management",
    userCount: 2,
    manager: "Mohammed Ali",
    createdAt: "2023-01-15",
  },
  {
    id: "D-003",
    name: "Field Services",
    description: "Field Service Technicians",
    userCount: 3,
    manager: "Omar Jamal",
    createdAt: "2023-01-15",
  },
  {
    id: "D-004",
    name: "Data Analysis",
    description: "Data Analysis and Reporting",
    userCount: 2,
    manager: "Fahad Mohammed",
    createdAt: "2023-01-15",
  },
  {
    id: "D-005",
    name: "Customer Service",
    description: "Customer Support and Service",
    userCount: 1,
    manager: "Ali Hassan",
    createdAt: "2023-01-15",
  },
]

// Mock data for audit log
const auditLogs = [
  {
    id: "AL-1001",
    user: "Ahmed Khalid",
    action: "User Created",
    details: "Created user account for Ibrahim Qasim",
    timestamp: "2023-12-01 08:30:22",
    ipAddress: "192.168.1.100",
  },
  {
    id: "AL-1002",
    user: "Ahmed Khalid",
    action: "Role Modified",
    details: "Updated permissions for Manager role",
    timestamp: "2023-12-01 09:15:45",
    ipAddress: "192.168.1.100",
  },
  {
    id: "AL-1003",
    user: "Abdullah Waleed",
    action: "User Login",
    details: "Successful login",
    timestamp: "2023-12-01 10:22:18",
    ipAddress: "192.168.1.101",
  },
  {
    id: "AL-1004",
    user: "Mohammed Ali",
    action: "Department Created",
    details: "Created new department: Customer Service",
    timestamp: "2023-12-01 11:05:33",
    ipAddress: "192.168.1.102",
  },
  {
    id: "AL-1005",
    user: "System",
    action: "User Locked",
    details: "User account locked after 5 failed login attempts: Fahad Mohammed",
    timestamp: "2023-12-01 12:45:10",
    ipAddress: "192.168.1.103",
  },
  {
    id: "AL-1006",
    user: "Ahmed Khalid",
    action: "User Unlocked",
    details: "Unlocked user account: Fahad Mohammed",
    timestamp: "2023-12-01 13:30:55",
    ipAddress: "192.168.1.100",
  },
  {
    id: "AL-1007",
    user: "Abdullah Waleed",
    action: "Permission Changed",
    details: "Modified system access permissions for Analyst role",
    timestamp: "2023-12-01 14:20:40",
    ipAddress: "192.168.1.101",
  },
  {
    id: "AL-1008",
    user: "System",
    action: "Password Reset",
    details: "Password reset requested for user: Nasser Rashid",
    timestamp: "2023-12-01 15:10:25",
    ipAddress: "192.168.1.104",
  },
  {
    id: "AL-1009",
    user: "Ahmed Khalid",
    action: "User Deactivated",
    details: "Deactivated user account: Nasser Rashid",
    timestamp: "2023-12-01 16:05:12",
    ipAddress: "192.168.1.100",
  },
  {
    id: "AL-1010",
    user: "System",
    action: "Backup Completed",
    details: "System user database backup completed successfully",
    timestamp: "2023-12-01 17:30:08",
    ipAddress: "192.168.1.1",
  },
]

export default function UserManagementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRole, setSelectedRole] = useState("all")
  const [selectedDepartment, setSelectedDepartment] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedActionType, setSelectedActionType] = useState("all")
  const [showCreateDepartmentModal, setShowCreateDepartmentModal] = useState(false)

  // Function to filter users based on search term and filters
  const filterUsers = () => {
    let filtered = users

    if (selectedRole !== "all") {
      filtered = filtered.filter((user) => user.role === selectedRole)
    }

    if (selectedDepartment !== "all") {
      filtered = filtered.filter((user) => user.department === selectedDepartment)
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter((user) => user.status === selectedStatus)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.department.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    return filtered
  }

  // Function to filter roles based on search term
  const filterRoles = () => {
    if (!searchTerm) return roles

    return roles.filter(
      (role) =>
        role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        role.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        role.id.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }

  // Function to filter departments based on search term
  const filterDepartments = () => {
    if (!searchTerm) return departments

    return departments.filter(
      (dept) =>
        dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.manager.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }

  // Function to filter audit logs based on search term and action type
  const filterAuditLogs = () => {
    let filtered = auditLogs

    if (selectedActionType !== "all") {
      filtered = filtered.filter((log) => log.action === selectedActionType)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (log) =>
          log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.id.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    return filtered
  }

  // Function to render search and filter controls for users tab
  const renderUserControls = () => (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search users..."
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Select value={selectedRole} onValueChange={setSelectedRole}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Filter by role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="Administrator">Administrator</SelectItem>
            <SelectItem value="Manager">Manager</SelectItem>
            <SelectItem value="Technician">Technician</SelectItem>
            <SelectItem value="Analyst">Analyst</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Filter by department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="IT">IT</SelectItem>
            <SelectItem value="Operations">Operations</SelectItem>
            <SelectItem value="Field Services">Field Services</SelectItem>
            <SelectItem value="Data Analysis">Data Analysis</SelectItem>
            <SelectItem value="Customer Service">Customer Service</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>
    </div>
  )

  // Function to render search and filter controls for roles tab
  const renderRoleControls = () => (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search roles..."
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>
    </div>
  )

  // Function to render search and filter controls for departments tab
  const renderDepartmentControls = () => (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search departments..."
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>
    </div>
  )

  // Function to render search and filter controls for audit log tab
  const renderAuditLogControls = () => (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search audit logs..."
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Select value={selectedActionType} onValueChange={setSelectedActionType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Actions</SelectItem>
            <SelectItem value="User Created">User Created</SelectItem>
            <SelectItem value="User Login">User Login</SelectItem>
            <SelectItem value="Role Modified">Role Modified</SelectItem>
            <SelectItem value="Department Created">Department Created</SelectItem>
            <SelectItem value="User Locked">User Locked</SelectItem>
            <SelectItem value="User Unlocked">User Unlocked</SelectItem>
            <SelectItem value="Permission Changed">Permission Changed</SelectItem>
            <SelectItem value="Password Reset">Password Reset</SelectItem>
            <SelectItem value="User Deactivated">User Deactivated</SelectItem>
            <SelectItem value="Backup Completed">Backup Completed</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm">
          <Calendar className="mr-2 h-4 w-4" />
          Date Range
        </Button>
        <Button variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Export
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
            <Breadcrumb items={[{ title: "User Management", href: "/user-management" }]} />
            <div className="flex items-center">
              <Users className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">User Management</h1>
            </div>
          </div>

          <Tabs defaultValue="users" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
              <TabsTrigger value="departments">Departments</TabsTrigger>
              <TabsTrigger value="audit">Audit Log</TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>System Users</CardTitle>
                      <CardDescription>Manage user accounts and access</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <UserPlus className="mr-2 h-4 w-4" />
                      Add User
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderUserControls()}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{users.length}</div>
                        <p className="text-xs text-muted-foreground">Registered system users</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                          {users.filter((u) => u.status === "Active").length}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {Math.round((users.filter((u) => u.status === "Active").length / users.length) * 100)}% of
                          total users
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">User Roles</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{new Set(users.map((u) => u.role)).size}</div>
                        <p className="text-xs text-muted-foreground">Different user roles in the system</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Departments</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{new Set(users.map((u) => u.department)).size}</div>
                        <p className="text-xs text-muted-foreground">Organizational departments</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>User ID</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Last Login</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filterUsers().map((user) => (
                          <TableRow key={user.id}>
                            <TableCell className="font-medium">{user.id}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage src={user.avatar} alt={user.name} />
                                  <AvatarFallback>
                                    {user.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                {user.name}
                              </div>
                            </TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {user.role === "Administrator" && <Shield className="mr-1 h-3 w-3" />}
                                {user.role === "Manager" && <Users className="mr-1 h-3 w-3" />}
                                {user.role === "Technician" && <Wrench className="mr-1 h-3 w-3" />}
                                {user.role === "Analyst" && <BarChart3 className="mr-1 h-3 w-3" />}
                                {user.role}
                              </Badge>
                            </TableCell>
                            <TableCell>{user.department}</TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  user.status === "Active"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                    : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                                }`}
                              >
                                {user.status === "Active" ? (
                                  <CheckCircle className="mr-1 h-3 w-3" />
                                ) : (
                                  <XCircle className="mr-1 h-3 w-3" />
                                )}
                                {user.status}
                              </span>
                            </TableCell>
                            <TableCell>{user.lastLogin}</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon">
                                <UserCog className="h-4 w-4" />
                                <span className="sr-only">Edit User</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="roles" className="space-y-4">
              <Tabs defaultValue="roles-list" className="space-y-4">
                <TabsList className="bg-secondary">
                  <TabsTrigger value="roles-list">Roles List</TabsTrigger>
                  <TabsTrigger value="create-role">Create Role</TabsTrigger>
                </TabsList>

                <TabsContent value="roles-list" className="space-y-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <CardTitle>Roles & Permissions</CardTitle>
                          <CardDescription>Manage user roles and access permissions</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {renderRoleControls()}

                      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 mb-6">
                        <Card>
                          <CardHeader>
                            <CardTitle>Role Distribution</CardTitle>
                            <CardDescription>Users by role</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {Array.from(new Set(users.map((u) => u.role))).map((role) => {
                                const count = users.filter((u) => u.role === role).length
                                const percentage = Math.round((count / users.length) * 100)
                                return (
                                  <div key={role} className="space-y-1">
                                    <div className="flex items-center justify-between text-sm">
                                      <span className="font-medium">{role}</span>
                                      <span>
                                        {count} users ({percentage}%)
                                      </span>
                                    </div>
                                    <Progress value={percentage} className="h-2" />
                                  </div>
                                )
                              })}
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle>Permission Categories</CardTitle>
                            <CardDescription>Available permission groups</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between rounded-md border p-3">
                                <div className="flex items-center gap-2">
                                  <Users className="h-4 w-4 text-primary" />
                                  <span className="text-sm font-medium">User Management</span>
                                </div>
                                <Badge>8 permissions</Badge>
                              </div>
                              <div className="flex items-center justify-between rounded-md border p-3">
                                <div className="flex items-center gap-2">
                                  <HardDrive className="h-4 w-4 text-primary" />
                                  <span className="text-sm font-medium">Meter Management</span>
                                </div>
                                <Badge>12 permissions</Badge>
                              </div>
                              <div className="flex items-center justify-between rounded-md border p-3">
                                <div className="flex items-center gap-2">
                                  <BarChart3 className="h-4 w-4 text-primary" />
                                  <span className="text-sm font-medium">Reporting</span>
                                </div>
                                <Badge>10 permissions</Badge>
                              </div>
                              <div className="flex items-center justify-between rounded-md border p-3">
                                <div className="flex items-center gap-2">
                                  <Settings className="h-4 w-4 text-primary" />
                                  <span className="text-sm font-medium">System Administration</span>
                                </div>
                                <Badge>15 permissions</Badge>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="rounded-md border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Role ID</TableHead>
                              <TableHead>Name</TableHead>
                              <TableHead>Description</TableHead>
                              <TableHead>Users</TableHead>
                              <TableHead>Permissions</TableHead>
                              <TableHead>Last Modified</TableHead>
                              <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {filterRoles().map((role) => (
                              <TableRow key={role.id}>
                                <TableCell className="font-medium">{role.id}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    {role.name === "Administrator" && <Shield className="h-4 w-4 text-red-600" />}
                                    {role.name === "Manager" && <Users className="h-4 w-4 text-blue-600" />}
                                    {role.name === "Technician" && <Wrench className="h-4 w-4 text-amber-600" />}
                                    {role.name === "Analyst" && <BarChart3 className="h-4 w-4 text-green-600" />}
                                    {role.name === "Viewer" && <Search className="h-4 w-4 text-purple-600" />}
                                    <span className="font-medium">{role.name}</span>
                                  </div>
                                </TableCell>
                                <TableCell>{role.description}</TableCell>
                                <TableCell>{role.userCount}</TableCell>
                                <TableCell>{role.permissions}</TableCell>
                                <TableCell>{role.lastModified}</TableCell>
                                <TableCell className="text-right">
                                  <div className="flex justify-end gap-2">
                                    <Button variant="ghost" size="icon">
                                      <Shield className="h-4 w-4" />
                                      <span className="sr-only">Edit Permissions</span>
                                    </Button>
                                    <Button variant="ghost" size="icon">
                                      <Settings className="h-4 w-4" />
                                      <span className="sr-only">Edit Role</span>
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="create-role" className="space-y-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-2">
                          <Shield className="h-5 w-5 text-primary" />
                          <div>
                            <CardTitle>Create New Role</CardTitle>
                            <CardDescription>Define a new role with custom permissions</CardDescription>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                          <label htmlFor="role-name" className="text-sm font-medium">
                            Role Name
                          </label>
                          <Input id="role-name" placeholder="Enter role name" />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="role-description" className="text-sm font-medium">
                            Description
                          </label>
                          <Input id="role-description" placeholder="Enter role description" />
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="text-sm font-medium block">Permissions</label>
                        <p className="text-xs text-muted-foreground">Configure access permissions for this role</p>
                      </div>

                      <Tabs defaultValue="user-management" className="h-full flex flex-col">
                        <div className="border-b sticky top-0 bg-background z-10">
                          <TabsList className="h-auto py-2 bg-transparent justify-start w-full overflow-x-auto flex-nowrap">
                            <TabsTrigger
                              value="user-management"
                              className="px-4 py-2 data-[state=active]:bg-primary/10"
                            >
                              <Users className="h-4 w-4 mr-2" />
                              Users
                            </TabsTrigger>
                            <TabsTrigger value="dashboard" className="px-4 py-2 data-[state=active]:bg-primary/10">
                              <BarChart3 className="h-4 w-4 mr-2" />
                              Dashboard
                            </TabsTrigger>
                            <TabsTrigger
                              value="data-management"
                              className="px-4 py-2 data-[state=active]:bg-primary/10"
                            >
                              <Database className="h-4 w-4 mr-2" />
                              Data
                            </TabsTrigger>
                            <TabsTrigger
                              value="meter-management"
                              className="px-4 py-2 data-[state=active]:bg-primary/10"
                            >
                              <Gauge className="h-4 w-4 mr-2" />
                              Meters
                            </TabsTrigger>
                            <TabsTrigger
                              value="valve-management"
                              className="px-4 py-2 data-[state=active]:bg-primary/10"
                            >
                              <Droplet className="h-4 w-4 mr-2" />
                              Valves
                            </TabsTrigger>
                            <TabsTrigger
                              value="network-management"
                              className="px-4 py-2 data-[state=active]:bg-primary/10"
                            >
                              <Network className="h-4 w-4 mr-2" />
                              Network
                            </TabsTrigger>
                            <TabsTrigger
                              value="remote-commands"
                              className="px-4 py-2 data-[state=active]:bg-primary/10"
                            >
                              <Terminal className="h-4 w-4 mr-2" />
                              Commands
                            </TabsTrigger>
                            <TabsTrigger value="work-orders" className="px-4 py-2 data-[state=active]:bg-primary/10">
                              <ClipboardList className="h-4 w-4 mr-2" />
                              Work Orders
                            </TabsTrigger>
                            <TabsTrigger value="alerts" className="px-4 py-2 data-[state=active]:bg-primary/10">
                              <Bell className="h-4 w-4 mr-2" />
                              Alerts
                            </TabsTrigger>
                            <TabsTrigger value="reporting" className="px-4 py-2 data-[state=active]:bg-primary/10">
                              <FileText className="h-4 w-4 mr-2" />
                              Reports
                            </TabsTrigger>
                            <TabsTrigger value="system-admin" className="px-4 py-2 data-[state=active]:bg-primary/10">
                              <Settings className="h-4 w-4 mr-2" />
                              System
                            </TabsTrigger>
                            <TabsTrigger value="mobile-app" className="px-4 py-2 data-[state=active]:bg-primary/10">
                              <Smartphone className="h-4 w-4 mr-2" />
                              Mobile
                            </TabsTrigger>
                          </TabsList>
                        </div>

                        <div className="overflow-y-auto pt-4 max-h-[500px]">
                          <TabsContent value="user-management" className="space-y-6 mt-0">
                            <Card className="border shadow-none">
                              <CardContent className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                  <div className="space-y-3">
                                    <h4 className="font-medium text-sm flex items-center text-primary">
                                      <Users className="h-5 w-5 mr-2" />
                                      User Accounts
                                    </h4>
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-view-users" className="h-4 w-4" />
                                        <label htmlFor="p-view-users" className="text-sm cursor-pointer">
                                          View Users
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-create-users" className="h-4 w-4" />
                                        <label htmlFor="p-create-users" className="text-sm cursor-pointer">
                                          Create Users
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-edit-users" className="h-4 w-4" />
                                        <label htmlFor="p-edit-users" className="text-sm cursor-pointer">
                                          Edit Users
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-delete-users" className="h-4 w-4" />
                                        <label htmlFor="p-delete-users" className="text-sm cursor-pointer">
                                          Delete Users
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-reset-password" className="h-4 w-4" />
                                        <label htmlFor="p-reset-password" className="text-sm cursor-pointer">
                                          Reset Passwords
                                        </label>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <h4 className="font-medium text-sm flex items-center text-primary">
                                      <Shield className="h-5 w-5 mr-2" />
                                      Roles & Permissions
                                    </h4>
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-view-roles" className="h-4 w-4" />
                                        <label htmlFor="p-view-roles" className="text-sm cursor-pointer">
                                          View Roles
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-create-roles" className="h-4 w-4" />
                                        <label htmlFor="p-create-roles" className="text-sm cursor-pointer">
                                          Create Roles
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-edit-roles" className="h-4 w-4" />
                                        <label htmlFor="p-edit-roles" className="text-sm cursor-pointer">
                                          Edit Roles
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-delete-roles" className="h-4 w-4" />
                                        <label htmlFor="p-delete-roles" className="text-sm cursor-pointer">
                                          Delete Roles
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-assign-roles" className="h-4 w-4" />
                                        <label htmlFor="p-assign-roles" className="text-sm cursor-pointer">
                                          Assign Roles
                                        </label>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <h4 className="font-medium text-sm flex items-center text-primary">
                                      <Building className="h-5 w-5 mr-2" />
                                      Departments
                                    </h4>
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-view-departments" className="h-4 w-4" />
                                        <label htmlFor="p-view-departments" className="text-sm cursor-pointer">
                                          View Departments
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-create-departments" className="h-4 w-4" />
                                        <label htmlFor="p-create-departments" className="text-sm cursor-pointer">
                                          Create Departments
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-edit-departments" className="h-4 w-4" />
                                        <label htmlFor="p-edit-departments" className="text-sm cursor-pointer">
                                          Edit Departments
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-delete-departments" className="h-4 w-4" />
                                        <label htmlFor="p-delete-departments" className="text-sm cursor-pointer">
                                          Delete Departments
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-assign-departments" className="h-4 w-4" />
                                        <label htmlFor="p-assign-departments" className="text-sm cursor-pointer">
                                          Assign to Departments
                                        </label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </TabsContent>

                          <TabsContent value="network-management" className="space-y-6 mt-0">
                            <Card className="border shadow-none">
                              <CardContent className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                  <div className="space-y-3">
                                    <h4 className="font-medium text-sm flex items-center text-primary">
                                      <Network className="h-5 w-5 mr-2" />
                                      DMAs
                                    </h4>
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-view-dmas" className="h-4 w-4" />
                                        <label htmlFor="p-view-dmas" className="text-sm cursor-pointer">
                                          View DMAs
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-create-dmas" className="h-4 w-4" />
                                        <label htmlFor="p-create-dmas" className="text-sm cursor-pointer">
                                          Create DMAs
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-edit-dmas" className="h-4 w-4" />
                                        <label htmlFor="p-edit-dmas" className="text-sm cursor-pointer">
                                          Edit DMAs
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-delete-dmas" className="h-4 w-4" />
                                        <label htmlFor="p-delete-dmas" className="text-sm cursor-pointer">
                                          Delete DMAs
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-configure-dmas" className="h-4 w-4" />
                                        <label htmlFor="p-configure-dmas" className="text-sm cursor-pointer">
                                          Configure DMAs
                                        </label>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <h4 className="font-medium text-sm flex items-center text-primary">
                                      <Building className="h-5 w-5 mr-2" />
                                      Organizations
                                    </h4>
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-view-organizations" className="h-4 w-4" />
                                        <label htmlFor="p-view-organizations" className="text-sm cursor-pointer">
                                          View Organizations
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-create-organizations" className="h-4 w-4" />
                                        <label htmlFor="p-create-organizations" className="text-sm cursor-pointer">
                                          Create Organizations
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-edit-organizations" className="h-4 w-4" />
                                        <label htmlFor="p-edit-organizations" className="text-sm cursor-pointer">
                                          Edit Organizations
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-assign-access" className="h-4 w-4" />
                                        <label htmlFor="p-assign-access" className="text-sm cursor-pointer">
                                          Assign Access Rights
                                        </label>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <h4 className="font-medium text-sm flex items-center text-primary">
                                      <Gauge className="h-5 w-5 mr-2" />
                                      Monitoring
                                    </h4>
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-view-network-status" className="h-4 w-4" />
                                        <label htmlFor="p-view-network-status" className="text-sm cursor-pointer">
                                          View Network Status
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-configure-alerts" className="h-4 w-4" />
                                        <label htmlFor="p-configure-alerts" className="text-sm cursor-pointer">
                                          Configure Alerts
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-manage-thresholds" className="h-4 w-4" />
                                        <label htmlFor="p-manage-thresholds" className="text-sm cursor-pointer">
                                          Manage Thresholds
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-export-network-data" className="h-4 w-4" />
                                        <label htmlFor="p-export-network-data" className="text-sm cursor-pointer">
                                          Export Network Data
                                        </label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </TabsContent>

                          <TabsContent value="mobile-app" className="space-y-6 mt-0">
                            <Card className="border shadow-none">
                              <CardContent className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                  <div className="space-y-3">
                                    <h4 className="font-medium text-sm flex items-center text-primary">
                                      <Smartphone className="h-5 w-5 mr-2" />
                                      Mobile Access
                                    </h4>
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-mobile-app-access" className="h-4 w-4" />
                                        <label htmlFor="p-mobile-app-access" className="text-sm cursor-pointer">
                                          Mobile App Access
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-mobile-offline-access" className="h-4 w-4" />
                                        <label htmlFor="p-mobile-offline-access" className="text-sm cursor-pointer">
                                          Offline Access
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-mobile-data-sync" className="h-4 w-4" />
                                        <label htmlFor="p-mobile-data-sync" className="text-sm cursor-pointer">
                                          Data Synchronization
                                        </label>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <h4 className="font-medium text-sm flex items-center text-primary">
                                      <Bell className="h-5 w-5 mr-2" />
                                      Notifications
                                    </h4>
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-send-push-notifications" className="h-4 w-4" />
                                        <label htmlFor="p-send-push-notifications" className="text-sm cursor-pointer">
                                          Send Push Notifications
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-manage-notification-templates" className="h-4 w-4" />
                                        <label
                                          htmlFor="p-manage-notification-templates"
                                          className="text-sm cursor-pointer"
                                        >
                                          Manage Templates
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-configure-notification-rules" className="h-4 w-4" />
                                        <label
                                          htmlFor="p-configure-notification-rules"
                                          className="text-sm cursor-pointer"
                                        >
                                          Configure Rules
                                        </label>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <h4 className="font-medium text-sm flex items-center text-primary">
                                      <ClipboardList className="h-5 w-5 mr-2" />
                                      Field Operations
                                    </h4>
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-field-data-collection" className="h-4 w-4" />
                                        <label htmlFor="p-field-data-collection" className="text-sm cursor-pointer">
                                          Data Collection
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-field-work-orders" className="h-4 w-4" />
                                        <label htmlFor="p-field-work-orders" className="text-sm cursor-pointer">
                                          Work Orders
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2 hover:bg-muted/40 p-1.5 rounded-md">
                                        <Checkbox id="p-field-reporting" className="h-4 w-4" />
                                        <label htmlFor="p-field-reporting" className="text-sm cursor-pointer">
                                          Field Reporting
                                        </label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </TabsContent>

                          {/* Add other tab contents as needed */}
                        </div>
                      </Tabs>

                      <div className="mt-6 flex justify-end space-x-3 pt-4 border-t">
                        <Button variant="outline">Cancel</Button>
                        <Button className="px-6">
                          <Save className="mr-2 h-4 w-4" />
                          Create Role
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>

            <TabsContent value="departments" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Departments</CardTitle>
                      <CardDescription>Manage organizational departments</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0" onClick={() => setShowCreateDepartmentModal(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Create Department
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderDepartmentControls()}

                  <div className="grid gap-4 grid-cols-1 mb-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Department Structure</CardTitle>
                        <CardDescription>
                          Organizational hierarchy with network management responsibilities
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="h-[450px] overflow-auto p-2">
                          {/* NWC HQ Level */}
                          <div className="flex justify-center mb-8">
                            <div className="relative">
                              <div className="flex flex-col items-center">
                                <div className="w-40 p-3 rounded-lg bg-primary text-primary-foreground text-center shadow-md">
                                  <div className="font-bold">NWC HQ</div>
                                  <div className="text-xs">National Water Company</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>
                              {/* Vertical line down from HQ */}
                              <div className="absolute left-1/2 top-[70px] h-8 w-px bg-border"></div>
                            </div>
                          </div>

                          {/* Executive Divisions Level */}
                          <div className="flex justify-center mb-8">
                            <div className="grid grid-cols-4 gap-12">
                              {/* Network Operations */}
                              <div className="flex flex-col items-center">
                                <div className="w-36 p-2 rounded-lg bg-blue-100 dark:bg-blue-900 text-center shadow-md">
                                  <div className="font-bold">Network Ops</div>
                                  <div className="text-xs">DMA Management</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>

                              {/* Technical Services */}
                              <div className="flex flex-col items-center">
                                <div className="w-36 p-2 rounded-lg bg-blue-100 dark:bg-blue-900 text-center shadow-md">
                                  <div className="font-bold">Technical</div>
                                  <div className="text-xs">Meter Infrastructure</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>

                              {/* IT & Systems */}
                              <div className="flex flex-col items-center">
                                <div className="w-36 p-2 rounded-lg bg-blue-100 dark:bg-blue-900 text-center shadow-md">
                                  <div className="font-bold">IT & Systems</div>
                                  <div className="text-xs">Access Management</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>

                              {/* Customer Service */}
                              <div className="flex flex-col items-center">
                                <div className="w-36 p-2 rounded-lg bg-blue-100 dark:bg-blue-900 text-center shadow-md">
                                  <div className="font-bold">Customer</div>
                                  <div className="text-xs">Organization Access</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>
                            </div>
                          </div>

                          {/* Horizontal line connecting divisions */}
                          <div className="relative flex justify-center mb-8">
                            <div className="absolute -top-8 left-[15%] right-[15%] h-px bg-border"></div>
                          </div>

                          {/* Regional Offices Level */}
                          <div className="flex justify-center mb-8">
                            <div className="grid grid-cols-5 gap-6">
                              {/* NWC Riyadh */}
                              <div className="flex flex-col items-center">
                                <div className="w-32 p-2 rounded-lg bg-green-100 dark:bg-green-900 text-center shadow-md">
                                  <div className="font-bold">NWC Riyadh</div>
                                  <div className="text-xs">Central Region</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>

                              {/* NWC Makkah */}
                              <div className="flex flex-col items-center">
                                <div className="w-32 p-2 rounded-lg bg-green-100 dark:bg-green-900 text-center shadow-md">
                                  <div className="font-bold">NWC Makkah</div>
                                  <div className="text-xs">Western Region</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>

                              {/* NWC Eastern */}
                              <div className="flex flex-col items-center">
                                <div className="w-32 p-2 rounded-lg bg-green-100 dark:bg-green-900 text-center shadow-md">
                                  <div className="font-bold">NWC Eastern</div>
                                  <div className="text-xs">Eastern Region</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>

                              {/* NWC Asir */}
                              <div className="flex flex-col items-center">
                                <div className="w-32 p-2 rounded-lg bg-green-100 dark:bg-green-900 text-center shadow-md">
                                  <div className="font-bold">NWC Asir</div>
                                  <div className="text-xs">Southern Region</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>

                              {/* NWC Madinah */}
                              <div className="flex flex-col items-center">
                                <div className="w-32 p-2 rounded-lg bg-green-100 dark:bg-green-900 text-center shadow-md">
                                  <div className="font-bold">NWC Madinah</div>
                                  <div className="text-xs">Northern Region</div>
                                </div>
                                <div className="h-8 w-px bg-border"></div>
                              </div>
                            </div>
                          </div>

                          {/* Horizontal line connecting regions */}
                          <div className="relative flex justify-center mb-8">
                            <div className="absolute -top-8 left-[10%] right-[10%] h-px bg-border"></div>
                          </div>

                          {/* Regional DMA Management */}
                          <div className="grid grid-cols-5 gap-4 mb-8">
                            {/* Riyadh DMAs */}
                            <div className="space-y-2">
                              <div className="text-center text-xs font-medium mb-1 text-muted-foreground">
                                DMA Management
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Riyadh Central DMA
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Riyadh North DMA
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Riyadh South DMA
                              </div>
                            </div>

                            {/* Makkah DMAs */}
                            <div className="space-y-2">
                              <div className="text-center text-xs font-medium mb-1 text-muted-foreground">
                                DMA Management
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Makkah Holy Sites
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Jeddah Coastal
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Taif Mountain
                              </div>
                            </div>

                            {/* Eastern DMAs */}
                            <div className="space-y-2">
                              <div className="text-center text-xs font-medium mb-1 text-muted-foreground">
                                DMA Management
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Dammam Industrial
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Al Khobar DMA
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Dhahran DMA
                              </div>
                            </div>

                            {/* Asir DMAs */}
                            <div className="space-y-2">
                              <div className="text-center text-xs font-medium mb-1 text-muted-foreground">
                                DMA Management
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Abha Highland
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Khamis Mushait
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Najran DMA
                              </div>
                            </div>

                            {/* Madinah DMAs */}
                            <div className="space-y-2">
                              <div className="text-center text-xs font-medium mb-1 text-muted-foreground">
                                DMA Management
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Madinah Central
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Yanbu Industrial
                              </div>
                              <div className="w-32 p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                Tabuk Northern
                              </div>
                            </div>
                          </div>

                          {/* Network Management Responsibilities */}
                          <div className="mt-8 border-t pt-6">
                            <h3 className="text-center font-medium mb-4">Network Management Responsibilities</h3>
                            <div className="grid grid-cols-4 gap-4">
                              {/* Network Operations */}
                              <div className="space-y-2">
                                <div className="text-center text-sm font-medium mb-2 text-primary">
                                  Network Operations
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  DMA Configuration
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  Pressure Management
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  Leakage Control
                                </div>
                              </div>

                              {/* Technical Services */}
                              <div className="space-y-2">
                                <div className="text-center text-sm font-medium mb-2 text-primary">
                                  Technical Services
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  Meter Installation
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  Network Modeling
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  Quality Control
                                </div>
                              </div>

                              {/* IT & Systems */}
                              <div className="space-y-2">
                                <div className="text-center text-sm font-medium mb-2 text-primary">IT & Systems</div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  User Permissions
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  System Security
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  Data Management
                                </div>
                              </div>

                              {/* Customer Service */}
                              <div className="space-y-2">
                                <div className="text-center text-sm font-medium mb-2 text-primary">
                                  Customer Service
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  Organization Setup
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  Visibility Control
                                </div>
                                <div className="w-full p-1 rounded bg-slate-100 dark:bg-slate-800 text-center text-xs font-medium">
                                  Access Requests
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 flex justify-end gap-2">
                          <Button variant="outline" size="sm">
                            <ZoomIn className="mr-2 h-4 w-4" />
                            Zoom In
                          </Button>
                          <Button variant="outline" size="sm">
                            <ZoomOut className="mr-2 h-4 w-4" />
                            Zoom Out
                          </Button>
                          <Button variant="outline" size="sm">
                            <Printer className="mr-2 h-4 w-4" />
                            Print
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Departments</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{departments.length}</div>
                        <p className="text-xs text-muted-foreground">Organizational departments</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Regional Offices</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">5</div>
                        <p className="text-xs text-muted-foreground">Geographic distribution</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Staff Distribution</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{users.length}</div>
                        <p className="text-xs text-muted-foreground">Total staff members</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Department Growth</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-600">+12%</div>
                        <p className="text-xs text-muted-foreground">Increase from last year</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Department Statistics</CardTitle>
                      <CardDescription>User distribution by department</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {departments.map((dept) => {
                          const percentage = Math.round((dept.userCount / users.length) * 100)
                          return (
                            <div key={dept.id} className="space-y-1">
                              <div className="flex items-center justify-between text-sm">
                                <span className="font-medium">{dept.name}</span>
                                <span>
                                  {dept.userCount} users ({percentage}%)
                                </span>
                              </div>
                              <Progress value={percentage} className="h-2" />
                            </div>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>

                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Department ID</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Users</TableHead>
                          <TableHead>Manager</TableHead>
                          <TableHead>Created</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filterDepartments().map((dept) => (
                          <TableRow key={dept.id}>
                            <TableCell className="font-medium">{dept.id}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Building className="h-4 w-4 text-primary" />
                                <span className="font-medium">{dept.name}</span>
                              </div>
                            </TableCell>
                            <TableCell>{dept.description}</TableCell>
                            <TableCell>{dept.userCount}</TableCell>
                            <TableCell>{dept.manager}</TableCell>
                            <TableCell>{dept.createdAt}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button variant="ghost" size="icon">
                                  <Users className="h-4 w-4" />
                                  <span className="sr-only">View Members</span>
                                </Button>
                                <Button variant="ghost" size="icon">
                                  <Settings className="h-4 w-4" />
                                  <span className="sr-only">Edit Department</span>
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="audit" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Audit Log</CardTitle>
                      <CardDescription>Track user activity and system changes</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <Calendar className="mr-2 h-4 w-4" />
                        Date Range
                      </Button>
                      <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export Log
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderAuditLogControls()}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Events</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{auditLogs.length}</div>
                        <p className="text-xs text-muted-foreground">Audit events in the selected period</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">User Actions</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {auditLogs.filter((log) => log.user !== "System").length}
                        </div>
                        <p className="text-xs text-muted-foreground">Actions performed by users</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">System Actions</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {auditLogs.filter((log) => log.user === "System").length}
                        </div>
                        <p className="text-xs text-muted-foreground">Automated system actions</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Unique Users</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {new Set(auditLogs.filter((log) => log.user !== "System").map((log) => log.user)).size}
                        </div>
                        <p className="text-xs text-muted-foreground">Users with recorded actions</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Log ID</TableHead>
                          <TableHead>User</TableHead>
                          <TableHead>Action</TableHead>
                          <TableHead>Details</TableHead>
                          <TableHead>Timestamp</TableHead>
                          <TableHead>IP Address</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filterAuditLogs().map((log) => (
                          <TableRow key={log.id}>
                            <TableCell className="font-medium">{log.id}</TableCell>
                            <TableCell>
                              {log.user === "System" ? (
                                <div className="flex items-center gap-2">
                                  <Settings className="h-4 w-4 text-muted-foreground" />
                                  <span className="font-medium">System</span>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <User className="h-4 w-4 text-muted-foreground" />
                                  <span>{log.user}</span>
                                </div>
                              )}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {log.action.includes("User") && <User className="mr-1 h-3 w-3" />}
                                {log.action.includes("Role") && <Shield className="mr-1 h-3 w-3" />}
                                {log.action.includes("Department") && <Building className="mr-1 h-3 w-3" />}
                                {log.action.includes("Login") && <Lock className="mr-1 h-3 w-3" />}
                                {log.action.includes("Password") && <Key className="mr-1 h-3 w-3" />}
                                {log.action.includes("Backup") && <Save className="mr-1 h-3 w-3" />}
                                {log.action}
                              </Badge>
                            </TableCell>
                            <TableCell>{log.details}</TableCell>
                            <TableCell>{log.timestamp}</TableCell>
                            <TableCell>{log.ipAddress}</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon">
                                <FileText className="h-4 w-4" />
                                <span className="sr-only">View Details</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Activity Timeline</CardTitle>
                        <CardDescription>Recent user and system activities</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {auditLogs.slice(0, 5).map((log) => (
                            <div key={log.id} className="flex gap-4">
                              <div className="relative mt-1">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-background">
                                  {log.action.includes("User") && <User className="h-4 w-4" />}
                                  {log.action.includes("Role") && <Shield className="h-4 w-4" />}
                                  {log.action.includes("Department") && <Building className="h-4 w-4" />}
                                  {log.action.includes("Login") && <Lock className="h-4 w-4" />}
                                  {log.action.includes("Password") && <Key className="h-4 w-4" />}
                                  {log.action.includes("Backup") && <Save className="h-4 w-4" />}
                                </div>
                                <div className="absolute left-4 top-8 h-full w-px bg-border"></div>
                              </div>
                              <div className="space-y-1 pb-4">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{log.action}</span>
                                  <Badge variant="outline" className="text-xs">
                                    <Clock className="mr-1 h-3 w-3" />
                                    {log.timestamp.split(" ")[1]}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">{log.details}</p>
                                <p className="text-xs text-muted-foreground">
                                  By {log.user} from {log.ipAddress}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Create Department Modal */}
          {showCreateDepartmentModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <div className="w-full max-w-2xl rounded-lg bg-background p-6 shadow-lg">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-medium">Create New Department</h3>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setShowCreateDepartmentModal(false)}>
                    <XCircle className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="dept-name" className="text-sm font-medium">
                      Department Name
                    </label>
                    <Input id="dept-name" placeholder="Enter department name" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="dept-description" className="text-sm font-medium">
                      Description
                    </label>
                    <Input id="dept-description" placeholder="Enter department description" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="dept-manager" className="text-sm font-medium">
                      Department Manager
                    </label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select manager" />
                      </SelectTrigger>
                      <SelectContent>
                        {users.map((user) => (
                          <SelectItem key={user.id} value={user.id}>
                            {user.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="dept-parent" className="text-sm font-medium">
                      Parent Department
                    </label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select parent department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None (Top Level)</SelectItem>
                        {departments.map((dept) => (
                          <SelectItem key={dept.id} value={dept.id}>
                            {dept.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex justify-end space-x-2 pt-4">
                    <Button variant="outline" onClick={() => setShowCreateDepartmentModal(false)}>
                      Cancel
                    </Button>
                    <Button>
                      <Save className="mr-2 h-4 w-4" />
                      Create Department
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  )
}

