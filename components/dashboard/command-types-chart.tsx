"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { name: "Valve Open", value: 35, color: "#10b981" },
  { name: "Valve Close", value: 30, color: "#ef4444" },
  { name: "Valve Adjust", value: 20, color: "#f97316" },
  { name: "Meter Read", value: 10, color: "#0ea5e9" },
  { name: "System Reset", value: 5, color: "#a855f7" },
]

export function CommandTypesChart() {
  return (
    <Chart.ResponsiveContainer width="100%" height={300}>
      <Chart.PieChart>
        <Chart.Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={2}
          dataKey="value"
          nameKey="name"
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Chart.Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Chart.Pie>
        <Chart.Tooltip content={<ChartTooltip />} />
        <Chart.Legend layout="vertical" verticalAlign="middle" align="right" />
      </Chart.PieChart>
    </Chart.ResponsiveContainer>
  )
}

