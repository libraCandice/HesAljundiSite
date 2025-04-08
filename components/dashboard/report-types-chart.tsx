"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { name: "Consumption Reports", value: 40, color: "#0ea5e9" },
  { name: "Leakage Reports", value: 25, color: "#f97316" },
  { name: "Maintenance Reports", value: 15, color: "#84cc16" },
  { name: "Quality Reports", value: 12, color: "#a855f7" },
  { name: "Financial Reports", value: 8, color: "#ef4444" },
]

export function ReportTypesChart() {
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

