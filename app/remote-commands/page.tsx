"use client"

import Link from "next/link"

import { useState } from "react"
import { Check, Clock, Filter, Play, RefreshCw, Search, Terminal, X, AlertCircle } from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Enhanced mock data for commands
const commands = [
  {
    id: "CMD-1001",
    meterId: "M-5432",
    type: "Read",
    parameters: "Current reading",
    status: "Completed",
    createdAt: "2023-12-01 08:30:22",
    completedAt: "2023-12-01 08:31:05",
    result: "Success",
  },
  {
    id: "CMD-1002",
    meterId: "M-2341",
    type: "Valve",
    parameters: "Open valve",
    status: "Completed",
    createdAt: "2023-12-01 09:15:45",
    completedAt: "2023-12-01 09:16:30",
    result: "Success",
  },
  {
    id: "CMD-1003",
    meterId: "M-7890",
    type: "Configuration",
    parameters: "Update interval: 6h",
    status: "In Progress",
    createdAt: "2023-12-01 10:22:18",
    completedAt: null,
    result: null,
  },
  {
    id: "CMD-1004",
    meterId: "M-3456",
    type: "Read",
    parameters: "Historical data",
    status: "Failed",
    createdAt: "2023-12-01 11:05:33",
    completedAt: "2023-12-01 11:06:45",
    result: "Communication error",
  },
  {
    id: "CMD-1005",
    meterId: "M-9012",
    type: "Valve",
    parameters: "Close valve",
    status: "Completed",
    createdAt: "2023-12-01 12:45:10",
    completedAt: "2023-12-01 12:46:22",
    result: "Success",
  },
  {
    id: "CMD-1006",
    meterId: "M-6789",
    type: "Firmware",
    parameters: "Update to v2.3.1",
    status: "Pending",
    createdAt: "2023-12-01 13:30:55",
    completedAt: null,
    result: null,
  },
  {
    id: "CMD-1007",
    meterId: "M-2345",
    type: "Read",
    parameters: "Battery level",
    status: "Completed",
    createdAt: "2023-12-01 14:20:40",
    completedAt: "2023-12-01 14:21:15",
    result: "Success",
  },
  {
    id: "CMD-1008",
    meterId: "M-8901",
    type: "Configuration",
    parameters: "Alarm thresholds",
    status: "Failed",
    createdAt: "2023-12-01 15:10:25",
    completedAt: "2023-12-01 15:12:40",
    result: "Invalid parameters",
  },
  {
    id: "CMD-1009",
    meterId: "M-4567",
    type: "Valve",
    parameters: "Check status",
    status: "In Progress",
    createdAt: "2023-12-01 16:05:12",
    completedAt: null,
    result: null,
  },
  {
    id: "CMD-1010",
    meterId: "M-0123",
    type: "Read",
    parameters: "Current reading",
    status: "Pending",
    createdAt: "2023-12-01 17:30:08",
    completedAt: null,
    result: null,
  },
  {
    id: "CMD-1011",
    meterId: "M-1234",
    type: "Valve",
    parameters: "Open valve",
    status: "Pending",
    createdAt: "2023-12-01 18:15:30",
    completedAt: null,
    result: null,
  },
  {
    id: "CMD-1012",
    meterId: "M-5678",
    type: "Configuration",
    parameters: "Update reporting interval",
    status: "In Progress",
    createdAt: "2023-12-01 19:20:45",
    completedAt: null,
    result: null,
  },
  {
    id: "CMD-1013",
    meterId: "M-9876",
    type: "Firmware",
    parameters: "Update to v2.3.2",
    status: "Failed",
    createdAt: "2023-12-01 20:05:10",
    completedAt: "2023-12-01 20:08:35",
    result: "Firmware verification failed",
  },
  {
    id: "CMD-1014",
    meterId: "M-5555",
    type: "Read",
    parameters: "Historical data",
    status: "Completed",
    createdAt: "2023-12-01 21:10:22",
    completedAt: "2023-12-01 21:11:05",
    result: "Success",
  },
  {
    id: "CMD-1015",
    meterId: "M-7777",
    type: "Valve",
    parameters: "Close valve",
    status: "Completed",
    createdAt: "2023-12-01 22:30:15",
    completedAt: "2023-12-01 22:31:20",
    result: "Success",
  },
]

export default function RemoteCommandsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  // Filter commands based on status
  const pendingCommands = commands.filter((command) => command.status === "Pending")
  const inProgressCommands = commands.filter((command) => command.status === "In Progress")
  const completedCommands = commands.filter((command) => command.status === "Completed")
  const failedCommands = commands.filter((command) => command.status === "Failed")

  // Function to filter commands based on search term
  const filterCommands = (commandsToFilter) => {
    if (!searchTerm) return commandsToFilter

    return commandsToFilter.filter(
      (command) =>
        command.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        command.meterId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        command.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        command.parameters.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }

  // Function to render command table
  const renderCommandTable = (commandsToDisplay) => (
    <div className="rounded-md border responsive-table-container">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Command ID</TableHead>
            <TableHead>Meter ID</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Parameters</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Completed</TableHead>
            <TableHead>Result</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {commandsToDisplay.length > 0 ? (
            commandsToDisplay.map((command) => (
              <TableRow key={command.id}>
                <TableCell className="font-medium">{command.id}</TableCell>
                <TableCell>
                  <Button
                    variant="link"
                    className="p-0 h-auto font-normal flex items-center gap-1 hover:bg-transparent hover:no-underline"
                    onClick={() => (window.location.href = `/meter-management?meterId=${command.meterId}`)}
                  >
                    {/*<Link className="h-3.5 w-3.5 mr-1" />*/}
                    <Link className="h-3.5 w-3.5 mr-1" href={`/meter-management?meterId=${command.meterId}`} />
                    {command.meterId}
                  </Button>
                </TableCell>
                <TableCell>{command.type}</TableCell>
                <TableCell>{command.parameters}</TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      command.status === "Completed"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                        : command.status === "Failed"
                          ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                          : command.status === "In Progress"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                    }`}
                  >
                    {command.status === "Completed" && <Check className="mr-1 h-3 w-3" />}
                    {command.status === "Failed" && <X className="mr-1 h-3 w-3" />}
                    {command.status === "In Progress" && <RefreshCw className="mr-1 h-3 w-3 animate-spin" />}
                    {command.status === "Pending" && <Clock className="mr-1 h-3 w-3" />}
                    {command.status}
                  </span>
                </TableCell>
                <TableCell>{command.createdAt}</TableCell>
                <TableCell>{command.completedAt || "-"}</TableCell>
                <TableCell>{command.result || "-"}</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">
                No commands found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )

  // Function to render search and filter controls
  const renderControls = (placeholder = "Search commands...") => (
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

  return (
    <>
      <MainNav />
      <div className="flex-1">
        <main className="w-full p-4 md:p-6 lg:p-8">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "Remote Commands", href: "/remote-commands" }]} />
            <div className="flex items-center">
              <Terminal className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">Remote Commands</h1>
            </div>
          </div>

          <Tabs defaultValue="all" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="all">All Commands</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="in-progress">In Progress</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="failed">Failed</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Remote Commands</CardTitle>
                      <CardDescription>Manage and monitor remote commands to water meters</CardDescription>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                      <Play className="mr-2 h-4 w-4" />
                      New Command
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls()}
                  {renderCommandTable(filterCommands(commands))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Pending Commands</CardTitle>
                      <CardDescription>Commands waiting to be executed</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <Play className="mr-2 h-4 w-4" />
                        Execute Selected
                      </Button>
                      <Button>
                        <Play className="mr-2 h-4 w-4" />
                        New Command
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search pending commands...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Pending Commands</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{pendingCommands.length}</div>
                        <p className="text-xs text-muted-foreground">
                          {Math.round((pendingCommands.length / commands.length) * 100)}% of total commands
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Average Wait Time</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">45 min</div>
                        <p className="text-xs text-muted-foreground">Average time in pending state</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Command Types</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{new Set(pendingCommands.map((cmd) => cmd.type)).size}</div>
                        <p className="text-xs text-muted-foreground">Different types of pending commands</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Oldest Pending</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {pendingCommands.length > 0
                            ? pendingCommands
                                .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())[0]
                                ?.createdAt.split(" ")[1]
                            : "N/A"}
                        </div>
                        <p className="text-xs text-muted-foreground">Time of oldest pending command</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderCommandTable(filterCommands(pendingCommands))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="in-progress" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>In Progress Commands</CardTitle>
                      <CardDescription>Commands currently being executed</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Refresh Status
                      </Button>
                      <Button>
                        <Play className="mr-2 h-4 w-4" />
                        New Command
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search in-progress commands...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{inProgressCommands.length}</div>
                        <p className="text-xs text-muted-foreground">
                          {Math.round((inProgressCommands.length / commands.length) * 100)}% of total commands
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Execution Time</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">~2 min</div>
                        <p className="text-xs text-muted-foreground">Average execution time</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Progress</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="text-2xl font-bold">65%</div>
                        <Progress value={65} className="h-2" />
                        <p className="text-xs text-muted-foreground">Estimated average completion</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Expected Completion</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">~1 min</div>
                        <p className="text-xs text-muted-foreground">Average time remaining</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderCommandTable(filterCommands(inProgressCommands))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Completed Commands</CardTitle>
                      <CardDescription>Successfully executed commands</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Select defaultValue="today">
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Select period" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="today">Today</SelectItem>
                          <SelectItem value="yesterday">Yesterday</SelectItem>
                          <SelectItem value="week">Last 7 days</SelectItem>
                          <SelectItem value="month">Last 30 days</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button>
                        <Play className="mr-2 h-4 w-4" />
                        New Command
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search completed commands...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Completed Commands</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{completedCommands.length}</div>
                        <p className="text-xs text-muted-foreground">
                          {Math.round((completedCommands.length / commands.length) * 100)}% of total commands
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-600">100%</div>
                        <p className="text-xs text-muted-foreground">All completed commands were successful</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Average Duration</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">45 sec</div>
                        <p className="text-xs text-muted-foreground">Average command execution time</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Command Types</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>Read</span>
                            <span className="font-medium">
                              {completedCommands.filter((cmd) => cmd.type === "Read").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Valve</span>
                            <span className="font-medium">
                              {completedCommands.filter((cmd) => cmd.type === "Valve").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Configuration</span>
                            <span className="font-medium">
                              {completedCommands.filter((cmd) => cmd.type === "Configuration").length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Firmware</span>
                            <span className="font-medium">
                              {completedCommands.filter((cmd) => cmd.type === "Firmware").length}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {renderCommandTable(filterCommands(completedCommands))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="failed" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Failed Commands</CardTitle>
                      <CardDescription>Commands that failed to execute</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-4 sm:mt-0">
                      <Button variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Retry Selected
                      </Button>
                      <Button>
                        <AlertCircle className="mr-2 h-4 w-4" />
                        Analyze Failures
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderControls("Search failed commands...")}

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Failed Commands</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-600">{failedCommands.length}</div>
                        <p className="text-xs text-muted-foreground">
                          {Math.round((failedCommands.length / commands.length) * 100)}% of total commands
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Failure Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                          {Math.round(
                            (failedCommands.length / (failedCommands.length + completedCommands.length)) * 100,
                          )}
                          %
                        </div>
                        <p className="text-xs text-muted-foreground">Of attempted command executions</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Common Errors</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>Communication error</span>
                            <span className="font-medium">1</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Invalid parameters</span>
                            <span className="font-medium">1</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>Firmware verification</span>
                            <span className="font-medium">1</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Affected Meters</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {new Set(failedCommands.map((cmd) => cmd.meterId)).size}
                        </div>
                        <p className="text-xs text-muted-foreground">Unique meters with failed commands</p>
                      </CardContent>
                    </Card>
                  </div>

                  {renderCommandTable(filterCommands(failedCommands))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  )
}

