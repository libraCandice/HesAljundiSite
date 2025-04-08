"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { name: "High Pressure", value: 12, color: "#ef4444" },
  { name: "Leakage", value: 8, color: "#3b82f6" },
  { name: "Communication Error", value: 15, color: "#f97316" },
  { name: "Battery Low", value: 5, color: "#a855f7" },
  { name: "Tampering", value: 3, color: "#84cc16" },
]

export function AlertDistributionChart() {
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

