"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { date: "Jan 1", reports: 5 },
  { date: "Jan 2", reports: 3 },
  { date: "Jan 3", reports: 4 },
  { date: "Jan 4", reports: 2 },
  { date: "Jan 5", reports: 6 },
  { date: "Jan 6", reports: 4 },
  { date: "Jan 7", reports: 8 },
  { date: "Jan 8", reports: 5 },
  { date: "Jan 9", reports: 7 },
  { date: "Jan 10", reports: 9 },
  { date: "Jan 11", reports: 6 },
  { date: "Jan 12", reports: 4 },
  { date: "Jan 13", reports: 5 },
  { date: "Jan 14", reports: 7 },
  { date: "Jan 15", reports: 10 },
  { date: "Jan 16", reports: 8 },
  { date: "Jan 17", reports: 6 },
  { date: "Jan 18", reports: 5 },
  { date: "Jan 19", reports: 7 },
  { date: "Jan 20", reports: 4 },
  { date: "Jan 21", reports: 6 },
  { date: "Jan 22", reports: 8 },
  { date: "Jan 23", reports: 9 },
  { date: "Jan 24", reports: 7 },
  { date: "Jan 25", reports: 5 },
  { date: "Jan 26", reports: 4 },
  { date: "Jan 27", reports: 6 },
  { date: "Jan 28", reports: 7 },
  { date: "Jan 29", reports: 8 },
  { date: "Jan 30", reports: 9 },
]

export function ReportGenerationChart() {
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
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value} reports`} />} />
        <Chart.Bar dataKey="reports" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={10} name="Reports Generated" />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

