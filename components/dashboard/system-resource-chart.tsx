"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { time: "00:00", cpu: 15, memory: 30, disk: 45 },
  { time: "01:00", cpu: 12, memory: 28, disk: 45 },
  { time: "02:00", cpu: 10, memory: 25, disk: 45 },
  { time: "03:00", cpu: 8, memory: 22, disk: 45 },
  { time: "04:00", cpu: 10, memory: 24, disk: 45 },
  { time: "05:00", cpu: 15, memory: 28, disk: 45 },
  { time: "06:00", cpu: 25, memory: 32, disk: 45 },
  { time: "07:00", cpu: 35, memory: 38, disk: 46 },
  { time: "08:00", cpu: 45, memory: 45, disk: 46 },
  { time: "09:00", cpu: 55, memory: 52, disk: 46 },
  { time: "10:00", cpu: 60, memory: 58, disk: 46 },
  { time: "11:00", cpu: 58, memory: 55, disk: 46 },
  { time: "12:00", cpu: 55, memory: 52, disk: 46 },
  { time: "13:00", cpu: 58, memory: 54, disk: 47 },
  { time: "14:00", cpu: 62, memory: 58, disk: 47 },
  { time: "15:00", cpu: 65, memory: 60, disk: 47 },
  { time: "16:00", cpu: 60, memory: 58, disk: 47 },
  { time: "17:00", cpu: 55, memory: 55, disk: 47 },
  { time: "18:00", cpu: 45, memory: 50, disk: 47 },
  { time: "19:00", cpu: 40, memory: 45, disk: 47 },
  { time: "20:00", cpu: 35, memory: 40, disk: 47 },
  { time: "21:00", cpu: 30, memory: 38, disk: 47 },
  { time: "22:00", cpu: 25, memory: 35, disk: 47 },
  { time: "23:00", cpu: 20, memory: 32, disk: 47 },
]

export function SystemResourceChart() {
  return (
    <Chart.ResponsiveContainer width="100%" height={300}>
      <Chart.ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <Chart.CartesianGrid strokeDasharray="3 3" vertical={false} />
        <Chart.XAxis
          dataKey="time"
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
          tickFormatter={(value) => `${value}%`}
        />
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value}%`} />} />
        <Chart.Line type="monotone" dataKey="cpu" stroke="#ef4444" strokeWidth={2} dot={false} name="CPU Usage" />
        <Chart.Line type="monotone" dataKey="memory" stroke="#0ea5e9" strokeWidth={2} dot={false} name="Memory Usage" />
        <Chart.Line type="monotone" dataKey="disk" stroke="#84cc16" strokeWidth={2} dot={false} name="Disk Usage" />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

