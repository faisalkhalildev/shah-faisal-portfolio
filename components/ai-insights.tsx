'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Brain, TrendingUp } from 'lucide-react'

interface SentimentData {
  label: string
  value: number
  color: string
}

interface AIInsightsProps {
  sentiment?: SentimentData[]
  trendData?: number[]
  title?: string
  description?: string
}

const defaultSentiment: SentimentData[] = [
  { label: 'positive', value: 62, color: 'bg-chart-positive' },
  { label: 'neutral', value: 24, color: 'bg-chart-neutral' },
  { label: 'negative', value: 14, color: 'bg-chart-negative' },
]

const defaultTrendData = [30, 35, 42, 48, 55, 62, 68, 75, 82, 88, 92, 98]

export function AIInsights({
  sentiment = defaultSentiment,
  trendData = defaultTrendData,
  title = 'AI Insights',
  description = 'Intelligent detection of emotions and trends',
}: AIInsightsProps) {
  return (
    <Card className="w-full max-w-2xl border-border/50 bg-card shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-chart-primary" />
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          </div>
          <span className="text-sm text-muted-foreground">{description}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Sentiment Progress Bars */}
        <div className="space-y-4">
          {sentiment.map((item) => (
            <div key={item.label} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-muted-foreground capitalize">
                  {item.label}
                </span>
                <span className={`font-semibold text-${item.color.replace('bg-', '')}`}>
                  {item.value}%
                </span>
              </div>
              <Progress
                value={item.value}
                className={`h-2 ${item.color}`}
                indicatorClassName={item.color}
              />
            </div>
          ))}
        </div>

        {/* Area Chart */}
        <div className="relative h-32 w-full">
          <svg
            viewBox="0 0 400 100"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            {/* Gradient Definition */}
            <defs>
              <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop
                  offset="0%"
                  stopColor="var(--color-chart-primary)"
                  stopOpacity="0.3"
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-chart-primary)"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            {/* Area Fill */}
            <path
              d={`M0,100 L0,${100 - trendData[0]} ${trendData
                .map((value, index) => {
                  const x = (index / (trendData.length - 1)) * 400
                  const y = 100 - value
                  return `L${x},${y}`
                })
                .join(' ')} L400,100 Z`}
              fill="url(#areaGradient)"
            />

            {/* Line */}
            <path
              d={`M0,${100 - trendData[0]} ${trendData
                .map((value, index) => {
                  const x = (index / (trendData.length - 1)) * 400
                  const y = 100 - value
                  return `L${x},${y}`
                })
                .join(' ')}`}
              fill="none"
              stroke="var(--color-chart-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

// Stats Card Component
interface StatCardProps {
  label: string
  value: string
  change?: number
  icon?: React.ReactNode
}

export function StatCard({ label, value, change, icon }: StatCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border/50 bg-card p-4 shadow-sm">
      {icon && (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-chart-primary/10">
          {icon}
        </div>
      )}
      <div className="flex-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="flex items-center gap-2">
          <p className="text-2xl font-bold text-foreground">{value}</p>
          {change !== undefined && (
            <div
              className={`flex items-center gap-1 text-xs ${
                change >= 0 ? 'text-chart-positive' : 'text-chart-negative'
              }`}
            >
              <TrendingUp className={`h-3 w-3 ${change < 0 && 'rotate-180'}`} />
              <span>{Math.abs(change)}%</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
