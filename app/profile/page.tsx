"use client"

import { useState } from "react"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Camera,
  Save,
  Shield,
  LogOut,
  Computer,
  Smartphone,
  Tablet,
  Search,
  RefreshCw,
  Download,
  Plus,
} from "lucide-react"

import { Breadcrumb } from "@/components/breadcrumb"
import { MainNav } from "@/components/main-nav"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function ProfilePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Mock data for activity log
  const activityLog = [
    { id: 1, action: "Logged in", timestamp: "Today, 10:30 AM", ip: "192.168.1.1", location: "Riyadh, SA" },
    {
      id: 2,
      action: "Updated profile information",
      timestamp: "Yesterday, 3:45 PM",
      ip: "192.168.1.1",
      location: "Riyadh, SA",
    },
    {
      id: 3,
      action: "Generated monthly consumption report",
      timestamp: "Yesterday, 2:15 PM",
      ip: "192.168.1.1",
      location: "Riyadh, SA",
    },
    {
      id: 4,
      action: "Created new alert rule",
      timestamp: "Mar 15, 2024, 11:20 AM",
      ip: "192.168.1.1",
      location: "Riyadh, SA",
    },
    {
      id: 5,
      action: "Password changed",
      timestamp: "Mar 10, 2024, 9:05 AM",
      ip: "192.168.1.1",
      location: "Riyadh, SA",
    },
    {
      id: 6,
      action: "Added new team member",
      timestamp: "Mar 5, 2024, 2:30 PM",
      ip: "192.168.1.1",
      location: "Riyadh, SA",
    },
    {
      id: 7,
      action: "System settings modified",
      timestamp: "Mar 1, 2024, 11:45 AM",
      ip: "192.168.1.1",
      location: "Riyadh, SA",
    },
  ]

  // Mock data for certifications
  const certifications = [
    { name: "Water Management Professional", issuer: "Saudi Water Authority", date: "Jan 2023", expires: "Jan 2026" },
    { name: "Advanced Data Analytics", issuer: "Data Science Institute", date: "Mar 2022", expires: "Mar 2025" },
    { name: "IoT Systems Specialist", issuer: "Tech Certification Board", date: "Nov 2021", expires: "Nov 2024" },
  ]

  // Mock data for skills
  const skills = [
    { name: "Water Management", level: 95 },
    { name: "Data Analysis", level: 85 },
    { name: "System Administration", level: 80 },
    { name: "Project Management", level: 75 },
    { name: "Technical Documentation", level: 70 },
  ]

  return (
    <>
      <MainNav />
      <div className="flex flex-1">
        <Sidebar className={sidebarOpen ? "" : "hidden"} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-6 space-y-4">
            <Breadcrumb items={[{ title: "Profile", href: "/profile" }]} />
            <div className="flex items-center">
              <User className="mr-2 h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">User Profile</h1>
            </div>
          </div>

          <Tabs defaultValue="personal" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="personal">Personal Information</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="activity">Activity Log</TabsTrigger>
              <TabsTrigger value="professional">Professional</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your personal information and profile picture</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex flex-col items-center space-y-4">
                      <Avatar className="h-32 w-32">
                        <AvatarImage src="/placeholder.svg?height=128&width=128" alt="Profile picture" />
                        <AvatarFallback>AD</AvatarFallback>
                      </Avatar>
                      <Button variant="outline" size="sm">
                        <Camera className="mr-2 h-4 w-4" />
                        Change Photo
                      </Button>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="first-name">First Name</Label>
                          <Input id="first-name" defaultValue="Admin" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="last-name">Last Name</Label>
                          <Input id="last-name" defaultValue="User" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue="admin@hes-system.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" defaultValue="+966 50 123 4567" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="department">Department</Label>
                          <Input id="department" defaultValue="IT" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="position">Position</Label>
                          <Input id="position" defaultValue="System Administrator" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Textarea id="address" defaultValue="Riyadh, Saudi Arabia" />
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Additional Information</CardTitle>
                  <CardDescription>Other details about your profile</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2 p-3 rounded-md border">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Joined Date</p>
                          <p className="text-sm text-muted-foreground">January 15, 2023</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-3 rounded-md border">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Location</p>
                          <p className="text-sm text-muted-foreground">Riyadh, Saudi Arabia</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-3 rounded-md border">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Email Verified</p>
                          <p className="text-sm text-muted-foreground">Yes</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-3 rounded-md border">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Phone Verified</p>
                          <p className="text-sm text-muted-foreground">Yes</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>Manage your password and security preferences</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button>Update Password</Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Two-Factor Authentication</CardTitle>
                  <CardDescription>Add an extra layer of security to your account</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">SMS Authentication</Label>
                        <p className="text-sm text-muted-foreground">Receive a code on your phone when signing in</p>
                      </div>
                      <Switch checked={true} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Authenticator App</Label>
                        <p className="text-sm text-muted-foreground">
                          Use an authenticator app to generate verification codes
                        </p>
                      </div>
                      <Switch checked={false} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Email Authentication</Label>
                        <p className="text-sm text-muted-foreground">Receive a code on your email when signing in</p>
                      </div>
                      <Switch checked={true} />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    <Shield className="mr-2 h-4 w-4" />
                    Configure Two-Factor Authentication
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Session Management</CardTitle>
                  <CardDescription>Manage your active sessions and devices</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Device</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Last Active</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Computer className="h-4 w-4 text-muted-foreground" />
                                <span>Windows PC (Current)</span>
                              </div>
                            </TableCell>
                            <TableCell>Riyadh, SA</TableCell>
                            <TableCell>Now</TableCell>
                            <TableCell className="text-right">
                              <Badge>Current</Badge>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Smartphone className="h-4 w-4 text-muted-foreground" />
                                <span>iPhone 13</span>
                              </div>
                            </TableCell>
                            <TableCell>Riyadh, SA</TableCell>
                            <TableCell>2 hours ago</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <LogOut className="h-4 w-4" />
                                <span className="sr-only">Log out</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Tablet className="h-4 w-4 text-muted-foreground" />
                                <span>iPad Pro</span>
                              </div>
                            </TableCell>
                            <TableCell>Jeddah, SA</TableCell>
                            <TableCell>Yesterday</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <LogOut className="h-4 w-4" />
                                <span className="sr-only">Log out</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                    <Button variant="outline" className="w-full">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log Out All Other Devices
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Manage how you receive notifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-medium mb-2">System Notifications</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Critical Alerts</Label>
                            <p className="text-sm text-muted-foreground">Notifications for critical system issues</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={true} />
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={true} />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Maintenance Updates</Label>
                            <p className="text-sm text-muted-foreground">Notifications about system maintenance</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={true} />
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={false} />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Performance Reports</Label>
                            <p className="text-sm text-muted-foreground">Weekly and monthly performance reports</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={true} />
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={false} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-2">Account Notifications</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Security Alerts</Label>
                            <p className="text-sm text-muted-foreground">Notifications about security-related events</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={true} />
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={true} />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Account Updates</Label>
                            <p className="text-sm text-muted-foreground">Notifications about changes to your account</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={true} />
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <Switch checked={false} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="outline">Reset to Default</Button>
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Preferences
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="activity" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Activity Log</CardTitle>
                  <CardDescription>View your recent account activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input type="search" placeholder="Search activity..." className="w-full pl-8" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Select defaultValue="all">
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by action" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Actions</SelectItem>
                            <SelectItem value="login">Login</SelectItem>
                            <SelectItem value="update">Updates</SelectItem>
                            <SelectItem value="report">Reports</SelectItem>
                            <SelectItem value="security">Security</SelectItem>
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
                    <div className="rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Action</TableHead>
                            <TableHead>Timestamp</TableHead>
                            <TableHead>IP Address</TableHead>
                            <TableHead>Location</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {activityLog.map((activity) => (
                            <TableRow key={activity.id}>
                              <TableCell className="font-medium">{activity.action}</TableCell>
                              <TableCell>{activity.timestamp}</TableCell>
                              <TableCell>{activity.ip}</TableCell>
                              <TableCell>{activity.location}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                    <div className="flex items-center justify-end space-x-2">
                      <Button variant="outline" size="sm" disabled>
                        Previous
                      </Button>
                      <Button variant="outline" size="sm">
                        Next
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="professional" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Professional Information</CardTitle>
                  <CardDescription>Manage your professional details and qualifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Work Experience</h3>
                      <div className="rounded-md border p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-medium">Senior Water Management Specialist</h4>
                            <p className="text-sm text-muted-foreground">Saudi Water Authority</p>
                          </div>
                          <Badge>Current</Badge>
                        </div>
                        <p className="text-sm mb-2">Jan 2023 - Present</p>
                        <p className="text-sm text-muted-foreground">
                          Responsible for overseeing water management systems, implementing efficiency measures, and
                          analyzing consumption data to optimize resource utilization.
                        </p>
                      </div>
                      <div className="rounded-md border p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-medium">Water Systems Analyst</h4>
                            <p className="text-sm text-muted-foreground">National Water Company</p>
                          </div>
                        </div>
                        <p className="text-sm mb-2">Mar 2020 - Dec 2022</p>
                        <p className="text-sm text-muted-foreground">
                          Analyzed water distribution networks, developed monitoring systems, and created reports on
                          consumption patterns and system performance.
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Work Experience
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Education</h3>
                      <div className="rounded-md border p-4">
                        <h4 className="font-medium">Master of Environmental Engineering</h4>
                        <p className="text-sm text-muted-foreground">King Fahd University of Petroleum and Minerals</p>
                        <p className="text-sm mb-2">2018 - 2020</p>
                        <p className="text-sm text-muted-foreground">
                          Specialized in Water Resources Management and Sustainable Systems
                        </p>
                      </div>
                      <div className="rounded-md border p-4">
                        <h4 className="font-medium">Bachelor of Civil Engineering</h4>
                        <p className="text-sm text-muted-foreground">King Saud University</p>
                        <p className="text-sm mb-2">2014 - 2018</p>
                        <p className="text-sm text-muted-foreground">
                          Focus on Environmental Engineering and Water Systems
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Education
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Certifications</h3>
                      <div className="rounded-md border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Certification</TableHead>
                              <TableHead>Issuing Organization</TableHead>
                              <TableHead>Date</TableHead>
                              <TableHead>Expires</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {certifications.map((cert, index) => (
                              <TableRow key={index}>
                                <TableCell className="font-medium">{cert.name}</TableCell>
                                <TableCell>{cert.issuer}</TableCell>
                                <TableCell>{cert.date}</TableCell>
                                <TableCell>{cert.expires}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                      <Button variant="outline" size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Certification
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Skills</h3>
                      <div className="space-y-3">
                        {skills.map((skill, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">{skill.name}</span>
                              <span className="text-sm font-medium">{skill.level}%</span>
                            </div>
                            <Progress value={skill.level} className="h-2" />
                          </div>
                        ))}
                      </div>
                      <Button variant="outline" size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Skill
                      </Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  )
}

