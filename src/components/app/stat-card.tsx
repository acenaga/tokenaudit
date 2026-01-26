"use client"

import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type StatCardProps = {
  title: string;
  value: string;
  description?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down';
  trendValue?: string;
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'gray';
  chartData?: { value: number }[];
};

const colorClasses = {
  primary: {
    bg: 'bg-primary/10',
    text: 'text-primary'
  },
  success: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-500'
  },
  warning: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-500'
  },
  danger: {
    bg: 'bg-destructive/10',
    text: 'text-destructive'
  },
  gray: {
    bg: 'bg-muted',
    text: 'text-muted-foreground'
  }
};

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  trendValue,
  color = 'primary',
  chartData,
}: StatCardProps) {
  const selectedColor = colorClasses[color];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={cn("p-2 rounded-lg", selectedColor.bg)}>
          <Icon className={cn("w-5 h-5", selectedColor.text)} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <div className="flex items-center text-xs text-muted-foreground mt-1">
            {trend === 'up' && <TrendingUp className="w-4 h-4 mr-1 text-emerald-500" />}
            {trend === 'down' && <TrendingDown className="w-4 h-4 mr-1 text-rose-500" />}
            <span className={cn(
              trend === 'up' && 'text-emerald-500',
              trend === 'down' && 'text-rose-500'
            )}>
              {trendValue && `${trendValue} `}
            </span>
            <span className="ml-1">{description}</span>
          </div>
        )}
        {chartData && (
          <div className="mt-4 h-12">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
