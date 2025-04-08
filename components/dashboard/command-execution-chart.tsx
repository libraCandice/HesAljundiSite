"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { date: "Jan 1", success: 42, failed: 3 },
  { date: "Jan 2", success: 38, failed: 2 },
  { date: "Jan 3", success: 45, failed: 4 },
  { date: "Jan 4", success: 40, failed: 1 },
  { date: "Jan 5", success: 43, failed: 2 },
  { date: "Jan 6", success: 41, failed: 3 },
  { date: "Jan 7", success: 48, failed: 2 },
  { date: "Jan 8", success: 44, failed: 1 },
  { date: "Jan 9", success: 52, failed: 3 },
  { date: "Jan 10", success: 58, failed: 5 },
  { date: "Jan 11", success: 54, failed: 2 },
  { date: "Jan 12", success: 49, failed: 1 },
  { date: "Jan 13", success: 45, failed: 2 },
  { date: "Jan 14", success: 51, failed: 3 },
  { date: "Jan 15", success: 62, failed: 4 },
]

export function CommandExecutionChart() {
  return (
    <Chart.ResponsiveContainer width="100%" height={300}>
      <Chart.ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <Chart.CartesianGrid strokeDasharray="3 3" vertical={false} />
        <Chart.XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          minTickGap={10}
          tick={{ fontSize: 12 }}
        />
        <Chart.YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => `${value}`}
        />
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value} commands`} />} />
        <Chart.Bar dataKey="success" fill="#10b981" radius={[4, 4, 0, 0]} barSize={10} name="Successful" stackId="a" />
        <Chart.Bar dataKey="failed" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={10} name="Failed" stackId="a" />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

