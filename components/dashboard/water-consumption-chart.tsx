"use client"

import { Chart, ChartTooltip } from "@/components/ui/chart"

const data = [
  { date: "Jan 1", consumption: 1250, average: 1100 },
  { date: "Jan 2", consumption: 1200, average: 1100 },
  { date: "Jan 3", consumption: 1340, average: 1100 },
  { date: "Jan 4", consumption: 1030, average: 1100 },
  { date: "Jan 5", consumption: 1240, average: 1100 },
  { date: "Jan 6", consumption: 1170, average: 1100 },
  { date: "Jan 7", consumption: 1280, average: 1100 },
  { date: "Jan 8", consumption: 1190, average: 1100 },
  { date: "Jan 9", consumption: 1350, average: 1100 },
  { date: "Jan 10", consumption: 1480, average: 1100 },
  { date: "Jan 11", consumption: 1420, average: 1100 },
  { date: "Jan 12", consumption: 1390, average: 1100 },
  { date: "Jan 13", consumption: 1250, average: 1100 },
  { date: "Jan 14", consumption: 1310, average: 1100 },
  { date: "Jan 15", consumption: 1520, average: 1100 },
  { date: "Jan 16", consumption: 1420, average: 1100 },
  { date: "Jan 17", consumption: 1380, average: 1100 },
  { date: "Jan 18", consumption: 1320, average: 1100 },
  { date: "Jan 19", consumption: 1450, average: 1100 },
  { date: "Jan 20", consumption: 1270, average: 1100 },
  { date: "Jan 21", consumption: 1390, average: 1100 },
  { date: "Jan 22", consumption: 1600, average: 1100 },
  { date: "Jan 23", consumption: 1780, average: 1100 },
  { date: "Jan 24", consumption: 1690, average: 1100 },
  { date: "Jan 25", consumption: 1540, average: 1100 },
  { date: "Jan 26", consumption: 1470, average: 1100 },
  { date: "Jan 27", consumption: 1380, average: 1100 },
  { date: "Jan 28", consumption: 1430, average: 1100 },
  { date: "Jan 29", consumption: 1510, average: 1100 },
  { date: "Jan 30", consumption: 1620, average: 1100 },
]

export function WaterConsumptionChart() {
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
          yAxisId="left"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => `${value} m³`}
        />
        <Chart.Tooltip content={<ChartTooltip formatter={(value: number) => `${value} m³`} />} />
        <Chart.Bar
          yAxisId="left"
          dataKey="consumption"
          fill="#0ea5e9"
          radius={[4, 4, 0, 0]}
          barSize={20}
          name="Daily Consumption"
        />
        <Chart.Line
          yAxisId="left"
          type="monotone"
          dataKey="average"
          stroke="#f97316"
          strokeWidth={2}
          dot={false}
          name="Monthly Average"
        />
        <Chart.Legend verticalAlign="top" height={40} />
      </Chart.ComposedChart>
    </Chart.ResponsiveContainer>
  )
}

