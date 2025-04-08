"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { time: "00:00", traffic: 2.1 },
  { time: "01:00", traffic: 1.8 },
  { time: "02:00", traffic: 1.6 },
  { time: "03:00", traffic: 1.5 },
  { time: "04:00", traffic: 1.7 },
  { time: "05:00", traffic: 2.3 },
  { time: "06:00", traffic: 3.2 },
  { time: "07:00", traffic: 5.4 },
  { time: "08:00", traffic: 7.8 },
  { time: "09:00", traffic: 9.2 },
  { time: "10:00", traffic: 10.1 },
  { time: "11:00", traffic: 9.8 },
  { time: "12:00", traffic: 9.5 },
  { time: "13:00", traffic: 9.9 },
  { time: "14:00", traffic: 10.2 },
  { time: "15:00", traffic: 10.5 },
  { time: "16:00", traffic: 10.3 },
  { time: "17:00", traffic: 9.7 },
  { time: "18:00", traffic: 8.2 },
  { time: "19:00", traffic: 7.1 },
  { time: "20:00", traffic: 5.9 },
  { time: "21:00", traffic: 4.5 },
  { time: "22:00", traffic: 3.2 },
  { time: "23:00", traffic: 2.5 },
]

export function NetworkTrafficChart() {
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
          tickFormatter={(value) => `${value} GB/s`}
        />
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value} GB/s`} />} />
        <Chart.Area
          type="monotone"
          dataKey="traffic"
          fill="#0ea5e9"
          fillOpacity={0.2}
          stroke="#0ea5e9"
          strokeWidth={2}
          name="Network Traffic"
        />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

