"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { date: "Jan 1", open: 12, close: 8, adjust: 5 },
  { date: "Jan 2", open: 9, close: 7, adjust: 6 },
  { date: "Jan 3", open: 14, close: 11, adjust: 8 },
  { date: "Jan 4", open: 10, close: 9, adjust: 4 },
  { date: "Jan 5", open: 12, close: 10, adjust: 7 },
  { date: "Jan 6", open: 11, close: 8, adjust: 5 },
  { date: "Jan 7", open: 13, close: 12, adjust: 9 },
  { date: "Jan 8", open: 9, close: 8, adjust: 6 },
  { date: "Jan 9", open: 15, close: 13, adjust: 8 },
  { date: "Jan 10", open: 18, close: 15, adjust: 10 },
  { date: "Jan 11", open: 14, close: 12, adjust: 7 },
  { date: "Jan 12", open: 13, close: 11, adjust: 9 },
  { date: "Jan 13", open: 12, close: 10, adjust: 6 },
  { date: "Jan 14", open: 13, close: 11, adjust: 8 },
  { date: "Jan 15", open: 15, close: 14, adjust: 10 },
]

export function ValveOperationsChart() {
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
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value} operations`} />} />
        <Chart.Bar dataKey="open" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={6} name="Open" />
        <Chart.Bar dataKey="close" fill="#f97316" radius={[4, 4, 0, 0]} barSize={6} name="Close" />
        <Chart.Bar dataKey="adjust" fill="#84cc16" radius={[4, 4, 0, 0]} barSize={6} name="Adjust" />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

