"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { api: "Meter Data API", responseTime: 42, successRate: 98 },
  { api: "Command API", responseTime: 38, successRate: 99.5 },
  { api: "Analytics API", responseTime: 65, successRate: 94 },
  { api: "User Management API", responseTime: 28, successRate: 100 },
  { api: "Reporting API", responseTime: 55, successRate: 97 },
]

export function ApiPerformanceChart() {
  return (
    <Chart.ResponsiveContainer width="100%" height={300}>
      <Chart.ComposedChart layout="vertical" data={data} margin={{ top: 10, right: 10, left: 100, bottom: 0 }}>
        <Chart.CartesianGrid strokeDasharray="3 3" horizontal={false} />
        <Chart.XAxis
          type="number"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tick={{ fontSize: 12 }}
          domain={[0, 100]}
        />
        <Chart.YAxis
          type="category"
          dataKey="api"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tick={{ fontSize: 12 }}
        />
        <Chart.Tooltip content={<ChartTooltip />} />
        <Chart.Bar dataKey="responseTime" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={10} name="Response Time (ms)" />
        <Chart.Bar dataKey="successRate" fill="#10b981" radius={[0, 4, 4, 0]} barSize={10} name="Success Rate (%)" />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

