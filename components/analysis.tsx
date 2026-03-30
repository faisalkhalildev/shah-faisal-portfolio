'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { BarChart3, TrendingUp } from 'lucide-react'

interface GaugeData {
  label: string
  value: number
  max: number
  formattedValue: string
}

interface BarData {
  label: string
  value: number
  formattedValue: string
  color: string
}

interface AnalysisProps {
  gauges?: GaugeData[]
  bars?: BarData[]
  trend?: number
  title?: string
  description?: string
}

const defaultGauges: GaugeData[] = [
  {
    label: 'Visitors',
    value: 67,
    max: 100,
    formattedValue: '67K',
  },
  {
    label: 'Social',
    value: 70,
    max: 100,
    formattedValue: '2.1M',
  },
  {
    label: 'News',
    value: 75,
    max: 100,
    formattedValue: '4.8M',
  },
]

const defaultBars: BarData[] = [
  {
    label: 'News',
    value: 100,
    formattedValue: '4.8M',
    color: 'bg-chart-primary',
  },
  {
    label: 'Social',
    value: 65,
    formattedValue: '2.1M',
    color: 'bg-chart-secondary',
  },
  {
    label: 'Opinions',
    value: 30,
    formattedValue: '67K',
    color: 'bg-chart-negative',
  },
]

export function Analysis({
  gauges = defaultGauges,
  bars = defaultBars,
  trend = 12.5,
  title = 'Analysis',
  description = 'Real-time data insights and trends',
}: AnalysisProps) {
  return (
    <Card className="w-full max-w-2xl border-border/50 bg-card shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-chart-primary" />
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          </div>
          <span className="text-sm text-muted-foreground">{description}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Trend Indicator */}
        <div className="flex items-center justify-between">
          <div
            className={`flex items-center gap-2 text-sm font-semibold ${
              trend >= 0 ? 'text-chart-positive' : 'text-chart-negative'
            }`}
          >
            <TrendingUp className={`h-4 w-4 ${trend < 0 && 'rotate-180'}`} />
            <span>{trend >= 0 ? '+' : ''}{trend}%</span>
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Trends Overview
          </span>
        </div>

        {/* Gauge Charts */}
        <div className="grid grid-cols-3 gap-4">
          {gauges.map((gauge, index) => (
            <GaugeChart
              key={gauge.label}
              value={gauge.value}
              max={gauge.max}
              label={gauge.label}
              formattedValue={gauge.formattedValue}
              delay={index * 100}
            />
          ))}
        </div>

        {/* Horizontal Bar Charts */}
        <div className="space-y-3">
          {bars.map((bar) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">
                  {bar.formattedValue}
                </span>
                <span className="text-muted-foreground">{bar.label}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full ${bar.color} transition-all duration-500 ease-out`}
                  style={{ width: `${bar.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface GaugeChartProps {
  value: number
  max: number
  label: string
  formattedValue: string
  delay?: number
}

function GaugeChart({
  value,
  max,
  label,
  formattedValue,
  delay = 0,
}: GaugeChartProps) {
  const percentage = (value / max) * 100
  const radius = 36
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-24 w-24">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
          {/* Background Circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="var(--color-muted)"
            strokeWidth="8"
            opacity="0.3"
          />
          
          {/* Gradient Definition */}
          <defs>
            <linearGradient id={`gauge-gradient-${label}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-chart-primary)" />
              <stop offset="100%" stopColor="var(--color-chart-secondary)" />
            </linearGradient>
          </defs>
          
          {/* Progress Circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={`url(#gauge-gradient-${label})`}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{
              animation: `gauge-fill 1s ease-out ${delay}ms forwards`,
            }}
          />
        </svg>
        
        {/* Center Value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-foreground">
            {formattedValue}
          </span>
          <span className="text-xs text-muted-foreground">
            {label}
          </span>
        </div>
      </div>
    </div>
  )
}

// Additional Stats Components
interface TrendingCardProps {
  title: string
  value: string
  change: number
  items: Array<{ label: string; value: string }>
}

export function TrendingCard({
  title,
  value,
  change,
  items,
}: TrendingCardProps) {
  return (
    <Card className="w-full border-border/50 bg-card shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-muted-foreground">
            {title}
          </h3>
          <div
            className={`flex items-center gap-1 text-xs font-semibold ${
              change >= 0 ? 'text-chart-positive' : 'text-chart-negative'
            }`}
          >
            <TrendingUp className={`h-3 w-3 ${change < 0 && 'rotate-180'}`} />
            <span>{change >= 0 ? '+' : ''}{change}%</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <p className="text-3xl font-bold text-foreground">{value}</p>
        </div>
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-muted-foreground">{item.label}</span>
              <span className="font-medium text-foreground">{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
