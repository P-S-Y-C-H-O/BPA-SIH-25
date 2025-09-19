"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { Users, Camera, Database, AlertTriangle, CheckCircle, Activity } from "lucide-react"

// Mock data for dashboard
const systemStats = {
  totalAnalyses: 12847,
  activeUsers: 1234,
  breedDatabase: 52,
  systemUptime: 99.8,
}

const recentAnalyses = [
  { id: 1, breed: "Gir", confidence: 94.2, timestamp: "2 minutes ago", status: "success" },
  { id: 2, breed: "Murrah", confidence: 87.5, timestamp: "5 minutes ago", status: "success" },
  { id: 3, breed: "Sahiwal", confidence: 91.8, timestamp: "8 minutes ago", status: "success" },
  { id: 4, breed: "Unknown", confidence: 45.2, timestamp: "12 minutes ago", status: "low_confidence" },
  { id: 5, breed: "Red Sindhi", confidence: 89.3, timestamp: "15 minutes ago", status: "success" },
]

const breedAnalysisData = [
  { breed: "Gir", count: 2847, percentage: 22.1 },
  { breed: "Murrah", count: 2234, percentage: 17.4 },
  { breed: "Sahiwal", count: 1876, percentage: 14.6 },
  { breed: "Red Sindhi", count: 1543, percentage: 12.0 },
  { breed: "Nili-Ravi", count: 1234, percentage: 9.6 },
  { breed: "Others", count: 3113, percentage: 24.3 },
]

const dailyUsageData = [
  { day: "Mon", analyses: 1847 },
  { day: "Tue", analyses: 2134 },
  { day: "Wed", analyses: 1923 },
  { day: "Thu", analyses: 2456 },
  { day: "Fri", analyses: 2187 },
  { day: "Sat", analyses: 1654 },
  { day: "Sun", analyses: 1432 },
]

const accuracyData = [
  { month: "Jan", accuracy: 89.2 },
  { month: "Feb", accuracy: 91.5 },
  { month: "Mar", accuracy: 93.1 },
  { month: "Apr", accuracy: 94.8 },
  { month: "May", accuracy: 95.2 },
  { month: "Jun", accuracy: 96.1 },
]

const COLORS = ["#ea580c", "#f97316", "#fb923c", "#fdba74", "#fed7aa", "#ffedd5"]

export function AdminDashboard() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d")

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Analyses</CardTitle>
            <Camera className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.totalAnalyses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.activeUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.2%</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Breed Database</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.breedDatabase}</div>
            <p className="text-xs text-muted-foreground">Indian cattle & buffalo breeds</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.systemUptime}%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">Excellent</span> performance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="breeds">Breed Management</TabsTrigger>
          <TabsTrigger value="system">System Health</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Analyses */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Analyses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAnalyses.map((analysis) => (
                    <div key={analysis.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            analysis.status === "success" ? "bg-green-500" : "bg-yellow-500"
                          }`}
                        />
                        <div>
                          <p className="text-sm font-medium">{analysis.breed}</p>
                          <p className="text-xs text-muted-foreground">{analysis.timestamp}</p>
                        </div>
                      </div>
                      <Badge variant={analysis.status === "success" ? "default" : "secondary"}>
                        {analysis.confidence}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Daily Usage Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Usage</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={dailyUsageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="analyses" fill="#ea580c" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Breed Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Breed Analysis Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={breedAnalysisData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ breed, percentage }) => `${breed} (${percentage}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {breedAnalysisData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Accuracy Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Model Accuracy Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={accuracyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[85, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="accuracy" stroke="#ea580c" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="breeds" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {breedAnalysisData.slice(0, 5).map((breed, index) => (
              <Card key={breed.breed}>
                <CardHeader>
                  <CardTitle className="text-lg">{breed.breed}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Analyses</span>
                      <span className="font-medium">{breed.count.toLocaleString()}</span>
                    </div>
                    <Progress value={breed.percentage} className="w-full" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{breed.percentage}% of total</span>
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">API Server</span>
                    </div>
                    <Badge variant="default" className="bg-green-500">
                      Online
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">AI Model</span>
                    </div>
                    <Badge variant="default" className="bg-green-500">
                      Active
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Database</span>
                    </div>
                    <Badge variant="default" className="bg-green-500">
                      Connected
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm">Storage</span>
                    </div>
                    <Badge variant="secondary" className="bg-yellow-500 text-white">
                      Warning
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>CPU Usage</span>
                      <span>45%</span>
                    </div>
                    <Progress value={45} className="w-full" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Memory Usage</span>
                      <span>67%</span>
                    </div>
                    <Progress value={67} className="w-full" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Storage Usage</span>
                      <span>82%</span>
                    </div>
                    <Progress value={82} className="w-full" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Network I/O</span>
                      <span>23%</span>
                    </div>
                    <Progress value={23} className="w-full" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
