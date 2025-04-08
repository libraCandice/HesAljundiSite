"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { month: "Jan", residential: 120, commercial: 45 },
  { month: "Feb", residential: 132, commercial: 38 },
  { month: "Mar", residential: 101, commercial: 42 },
  { month: "Apr", residential: 134, commercial: 35 },
  { month: "May", residential: 90, commercial: 30 },
  { month: "Jun", residential: 230, commercial: 55 },
  { month: "Jul", residential: 210, commercial: 48 },
  { month: "Aug", residential: 170, commercial: 46 },
  { month: "Sep", residential: 150, commercial: 41 },
  { month: "Oct", residential: 160, commercial: 49 },
  { month: "Nov", residential: 175, commercial: 52 },
  { month: "Dec", residential: 190, commercial: 60 },
]

export function MeterInstallationChart() {
  return (
    <Chart.ResponsiveContainer width="100%" height={300}>
      <Chart.ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <Chart.CartesianGrid strokeDasharray="3 3" vertical={false} />
        <Chart.XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} tick={{ fontSize: 12 }} />
        <Chart.YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => `${value}`}
        />
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value} meters`} />} />
        <Chart.Bar
          dataKey="residential"
          fill="#0ea5e9"
          radius={[4, 4, 0, 0]}
          barSize={20}
          name="Residential"
          stackId="a"
        />
        <Chart.Bar
          dataKey="commercial"
          fill="#f97316"
          radius={[4, 4, 0, 0]}
          barSize={20}
          name="Commercial"
          stackId="a"
        />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

