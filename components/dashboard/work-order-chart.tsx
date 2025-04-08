"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { month: "Jan", completed: 42, pending: 15, overdue: 3 },
  { month: "Feb", completed: 38, pending: 12, overdue: 2 },
  { month: "Mar", completed: 45, pending: 18, overdue: 5 },
  { month: "Apr", completed: 40, pending: 14, overdue: 1 },
  { month: "May", completed: 43, pending: 16, overdue: 2 },
  { month: "Jun", completed: 48, pending: 20, overdue: 4 },
  { month: "Jul", completed: 52, pending: 18, overdue: 3 },
  { month: "Aug", completed: 55, pending: 15, overdue: 2 },
  { month: "Sep", completed: 48, pending: 12, overdue: 1 },
  { month: "Oct", completed: 45, pending: 14, overdue: 3 },
  { month: "Nov", completed: 50, pending: 16, overdue: 4 },
  { month: "Dec", completed: 58, pending: 20, overdue: 5 },
]

export function WorkOrderChart() {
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
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value} orders`} />} />
        <Chart.Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} barSize={8} name="Completed" />
        <Chart.Bar dataKey="pending" fill="#f97316" radius={[4, 4, 0, 0]} barSize={8} name="Pending" />
        <Chart.Bar dataKey="overdue" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={8} name="Overdue" />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

