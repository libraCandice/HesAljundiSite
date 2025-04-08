"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { name: "Administrators", value: 5, color: "#ef4444" },
  { name: "Managers", value: 8, color: "#f97316" },
  { name: "Operators", value: 15, color: "#0ea5e9" },
  { name: "Technicians", value: 10, color: "#84cc16" },
  { name: "Viewers", value: 4, color: "#a855f7" },
]

export function UserRolesChart() {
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

