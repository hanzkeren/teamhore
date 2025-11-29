"use client"

import { LineChart, Line, Area, XAxis, YAxis, CartesianGrid, Brush, ReferenceLine } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart"

const data = [
  { name: "Jan", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Feb", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Mar", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Apr", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "May", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Jun", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Jul", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Aug", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Sep", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Oct", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Nov", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Dec", total: Math.floor(Math.random() * 5000) + 1000 },
]

const chartConfig: ChartConfig = {
  total: {
    label: "Total",
    color: "oklch(var(--primary))",
  },
}

export function Graph() {
  const avg = Math.round(data.reduce((a, b) => a + b.total, 0) / data.length)

  return (
    <ChartContainer config={chartConfig} className="w-full h-[350px]">
      <LineChart data={data} margin={{ left: 4, right: 16, top: 8, bottom: 8 }}>
        <defs>
          <linearGradient id="fillTotal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-total)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--color-total)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} width={60} />

        <ChartTooltip
          cursor={{ stroke: "hsl(var(--muted-foreground))", strokeDasharray: 4 }}
          content={<ChartTooltipContent nameKey="name" />}
        />
        <ChartLegend content={<ChartLegendContent />} />

        <ReferenceLine y={avg} stroke="var(--color-total)" strokeDasharray="4 4" />

        <Area
          type="monotone"
          dataKey="total"
          stroke="transparent"
          fill="url(#fillTotal)"
          activeDot={false}
          isAnimationActive={true}
          animationDuration={600}
        />

        <Line
          type="monotone"
          dataKey="total"
          stroke="var(--color-total)"
          strokeWidth={2}
          dot={{ r: 3 }}
          activeDot={{ r: 5 }}
          isAnimationActive={true}
          animationDuration={700}
          animationEasing="ease-in-out"
        />

        <Brush height={20} travellerWidth={10} />
      </LineChart>
    </ChartContainer>
  )
}
