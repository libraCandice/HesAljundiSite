"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { date: "Jan 1", dataPoints: 425000 },
  { date: "Jan 2", dataPoints: 412000 },
  { date: "Jan 3", dataPoints: 434000 },
  { date: "Jan 4", dataPoints: 403000 },
  { date: "Jan 5", dataPoints: 424000 },
  { date: "Jan 6", dataPoints: 417000 },
  { date: "Jan 7", dataPoints: 428000 },
  { date: "Jan 8", dataPoints: 419000 },
  { date: "Jan 9", dataPoints: 435000 },
  { date: "Jan 10", dataPoints: 448000 },
  { date: "Jan 11", dataPoints: 442000 },
  { date: "Jan 12", dataPoints: 439000 },
  { date: "Jan 13", dataPoints: 425000 },
  { date: "Jan 14", dataPoints: 431000 },
  { date: "Jan 15", dataPoints: 452000 },
  { date: "Jan 16", dataPoints: 442000 },
  { date: "Jan 17", dataPoints: 438000 },
  { date: "Jan 18", dataPoints: 432000 },
  { date: "Jan 19", dataPoints: 445000 },
  { date: "Jan 20", dataPoints: 427000 },
  { date: "Jan 21", dataPoints: 439000 },
  { date: "Jan 22", dataPoints: 460000 },
  { date: "Jan 23", dataPoints: 478000 },
  { date: "Jan 24", dataPoints: 469000 },
  { date: "Jan 25", dataPoints: 454000 },
  { date: "Jan 26", dataPoints: 447000 },
  { date: "Jan 27", dataPoints: 438000 },
  { date: "Jan 28", dataPoints: 443000 },
  { date: "Jan 29", dataPoints: 451000 },
  { date: "Jan 30", dataPoints: 462000 },
]

export function DataCollectionChart() {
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
          tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
        />
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value.toLocaleString()} points`} />} />
        <Chart.Area
          type="monotone"
          dataKey="dataPoints"
          fill="#0ea5e9"
          fillOpacity={0.2}
          stroke="#0ea5e9"
          strokeWidth={2}
          name="Data Points"
        />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

