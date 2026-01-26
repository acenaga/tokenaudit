"use client"

import { Pie, PieChart } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { countryData } from "@/lib/data"

const chartConfig = countryData.reduce((acc, cur) => {
  acc[cur.name] = { label: cur.name, color: cur.color };
  return acc;
}, {} as ChartConfig);

export function CountryDistributionChart() {
  return (
    <div className="flex flex-col sm:flex-row items-center h-full">
      <ChartContainer config={chartConfig} className="h-[200px] w-full sm:w-1/2">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
          <Pie
            data={countryData}
            dataKey="value"
            nameKey="name"
            innerRadius={50}
            outerRadius={80}
            strokeWidth={2}
          />
        </PieChart>
      </ChartContainer>
      <div className="w-full sm:w-1/2 space-y-2 mt-4 sm:mt-0">
        {countryData.map((country) => (
          <div key={country.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: country.color }} />
              <span className="text-muted-foreground">{country.name}</span>
            </div>
            <span className="font-medium text-foreground">{country.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
