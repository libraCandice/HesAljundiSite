"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { date: "Jan 1", logins: 15 },
  { date: "Jan 2", logins: 12 },
  { date: "Jan 3", logins: 18 },
  { date: "Jan 4", logins: 14 },
  { date: "Jan 5", logins: 16 },
  { date: "Jan 6", logins: 13 },
  { date: "Jan 7", logins: 19 },
  { date: "Jan 8", logins: 15 },
  { date: "Jan 9", logins: 21 },
  { date: "Jan 10", logins: 24 },
  { date: "Jan 11", logins: 22 },
  { date: "Jan 12", logins: 18 },
  { date: "Jan 13", logins: 16 },
  { date: "Jan 14", logins: 19 },
  { date: "Jan 15", logins: 23 },
  { date: "Jan 16", logins: 20 },
  { date: "Jan 17", logins: 17 },
  { date: "Jan 18", logins: 15 },
  { date: "Jan 19", logins: 18 },
  { date: "Jan 20", logins: 14 },
  { date: "Jan 21", logins: 16 },
  { date: "Jan 22", logins: 19 },
  { date: "Jan 23", logins: 22 },
  { date: "Jan 24", logins: 20 },
  { date: "Jan 25", logins: 17 },
  { date: "Jan 26", logins: 15 },
  { date: "Jan 27", logins: 18 },
  { date: "Jan 28", logins: 19 },
  { date: "Jan 29", logins: 21 },
  { date: "Jan 30", logins: 23 },
]

export function UserActivityChart() {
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
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value} logins`} />} />
        <Chart.Line
          type="monotone"
          dataKey="logins"
          stroke="#0ea5e9"
          strokeWidth={2}
          dot={{ r: 3 }}
          name="User Logins"
        />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

