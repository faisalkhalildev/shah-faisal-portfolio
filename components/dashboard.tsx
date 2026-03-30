'use client'

import { AIInsights } from '@/components/ai-insights'
import { Analysis } from '@/components/analysis'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Code, Users, Briefcase, TrendingUp } from 'lucide-react'

interface DashboardProps {
  showAIInsights?: boolean
  showAnalysis?: boolean
  showStats?: boolean
}

export function Dashboard({
  showAIInsights = true,
  showAnalysis = true,
  showStats = true,
}: DashboardProps) {
  return (
    <div className="w-full space-y-6">
      {/* Stats Grid */}
      {showStats && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={<Code className="h-5 w-5 text-chart-primary" />}
            label="Projects"
            value="50+"
            change={12}
          />
          <StatCard
            icon={<Users className="h-5 w-5 text-chart-secondary" />}
            label="Clients"
            value="35+"
            change={8}
          />
          <StatCard
            icon={<Briefcase className="h-5 w-5 text-chart-positive" />}
            label="Experience"
            value="5 Years"
            change={20}
          />
          <StatCard
            icon={<TrendingUp className="h-5 w-5 text-chart-negative" />}
            label="Growth"
            value="95%"
            change={-3}
          />
        </div>
      )}

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {showAIInsights && <AIInsights />}
        {showAnalysis && <Analysis />}
      </div>
    </div>
  )
}

interface StatCardProps {
  icon: React.ReactNode
  label: string
  value: string
  change: number
}

function StatCard({ icon, label, value, change }: StatCardProps) {
  return (
    <Card className="border-border/50 bg-card shadow-sm transition-all hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/50">
          {icon}
        </div>
        <div
          className={`flex items-center gap-1 text-xs font-semibold ${
            change >= 0 ? 'text-chart-positive' : 'text-chart-negative'
          }`}
        >
          <TrendingUp className={`h-3 w-3 ${change < 0 && 'rotate-180'}`} />
          <span>{change >= 0 ? '+' : ''}{change}%</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  )
}
