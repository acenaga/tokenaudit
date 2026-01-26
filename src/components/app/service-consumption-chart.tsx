"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { serviceData } from "@/lib/data"

const chartConfig = {
  tokens: {
    label: "Tokens (MTok)",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function ServiceConsumptionChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <BarChart
        accessibilityLayer
        data={serviceData}
        layout="vertical"
        margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
      >
        <CartesianGrid horizontal={false} />
        <YAxis
          dataKey="name"
          type="category"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          width={120}
          fontSize={12}
        />
        <XAxis type="number" dataKey="tokens" hide />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
        <Bar dataKey="tokens" fill="var(--color-tokens)" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ChartContainer>
  )
}
