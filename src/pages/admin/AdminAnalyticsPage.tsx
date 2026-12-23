
import { useMemo, useState } from "react"
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Leaf,
  MessageSquare,
  ShoppingBag,
  Sprout,
  Users,
} from "lucide-react"

const analyticsData = {
  "7": {
    users: [18, 24, 20, 32, 28, 40, 35],
    community: [12, 18, 14, 22, 19, 27, 24],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    registrations: "197",
    posts: "136",
    sales: "84",
    growth: "+12.8%",
  },
  "30": {
    users: [22, 30, 25, 42, 35, 48, 40, 55, 45, 60, 52, 68],
    community: [14, 20, 17, 26, 22, 30, 25, 35, 28, 39, 33, 45],
    labels: ["1", "3", "5", "7", "9", "11", "13", "15", "17", "19", "21", "23"],
    registrations: "842",
    posts: "568",
    sales: "356",
    growth: "+18.4%",
  },
  "90": {
    users: [20, 28, 25, 38, 32, 45, 40, 55, 48, 62, 58, 75],
    community: [12, 18, 16, 24, 20, 28, 25, 34, 30, 40, 36, 48],
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"],
    registrations: "2,460",
    posts: "1,728",
    sales: "1,024",
    growth: "+24.6%",
  },
}

type Period = "7" | "30" | "90"

function AnalyticsStat({
  title,
  value,
  change,
  icon: Icon,
}: {
  title: string
  value: string
  change: string
  icon: typeof Users
}) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <Icon size={19} />
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between gap-2">
        <h3 className="text-2xl font-bold">{value}</h3>
        <span className="flex items-center gap-1 text-xs font-medium text-green-600">
          <ArrowUpRight size={14} />
          {change}
        </span>
      </div>

      <p className="mt-2 text-xs text-muted-foreground">
        Compared with the previous period
      </p>
    </div>
  )
}

function BarChart({
  title,
  description,
  values,
  labels,
}: {
  title: string
  description: string
  values: number[]
  labels: string[]
}) {
  const maximum = Math.max(...values, 1)

  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </div>

      <div className="mt-8 flex h-52 items-end gap-2 sm:gap-3">
        {values.map((value, index) => (
          <div
            key={`${labels[index]}-${index}`}
            className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="flex h-full w-full items-end justify-center">
              <div
                title={`${value} activities`}
                className="w-full max-w-9 rounded-t-md bg-primary/80 transition-all duration-500 hover:bg-primary"
                style={{
                  height: `${(value / maximum) * 100}%`,
                  minHeight: "4px",
                }}
              />
            </div>

            <span className="text-[10px] text-muted-foreground sm:text-xs">
              {labels[index]}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProgressItem({
  label,
  value,
  percentage,
}: {
  label: string
  value: string
  percentage: number
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm text-muted-foreground">{value}</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function AdminAnalyticsPage() {
  const [period, setPeriod] = useState<Period>("30")

  const data = useMemo(() => analyticsData[period], [period])

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Analytics Overview
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor Plantive's platform performance and growth.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border bg-card px-3">
          <CalendarDays size={17} className="text-muted-foreground" />

          <select
            value={period}
            onChange={(event) =>
              setPeriod(event.target.value as Period)
            }
            className="h-10 bg-transparent text-sm outline-none"
            aria-label="Select analytics date range"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Sample data notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
        <Activity size={19} className="mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-semibold">Demo analytics data</p>
          <p className="mt-1 text-xs leading-5 text-amber-800">
            These statistics are illustrative sample data, not actual
            platform records. They will be replaced with backend analytics.
          </p>
        </div>
      </div>

      {/* Main statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AnalyticsStat
          title="Total Users"
          value="1,284"
          change="+12.8%"
          icon={Users}
        />
        <AnalyticsStat
          title="New Registrations"
          value={data.registrations}
          change={data.growth}
          icon={Sprout}
        />
        <AnalyticsStat
          title="Community Posts"
          value={data.posts}
          change="+8.2%"
          icon={MessageSquare}
        />
        <AnalyticsStat
          title="Marketplace Sales"
          value={data.sales}
          change="+15.3%"
          icon={ShoppingBag}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-5 xl:grid-cols-2">
        <BarChart
          title="User Registration Trends"
          description="Illustrative new user activity over the selected period"
          values={data.users}
          labels={data.labels}
        />

        <BarChart
          title="Community Activity"
          description="Illustrative community engagement over time"
          values={data.community}
          labels={data.labels}
        />
      </div>

      {/* Platform statistics */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="mb-6 flex items-center gap-2">
            <Leaf size={20} className="text-primary" />
            <div>
              <h3 className="font-semibold">Garden & Plant Statistics</h3>
              <p className="text-xs text-muted-foreground">
                Sample platform data
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Total Gardens</p>
              <p className="mt-2 text-2xl font-bold">2,856</p>
            </div>

            <div className="rounded-lg bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">User Plants</p>
              <p className="mt-2 text-2xl font-bold">12,480</p>
            </div>

            <div className="rounded-lg bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Plant Species</p>
              <p className="mt-2 text-2xl font-bold">248</p>
            </div>

            <div className="rounded-lg bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Healthy Plants</p>
              <p className="mt-2 text-2xl font-bold">8,640</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="mb-6 flex items-center gap-2">
            <BarChart3 size={20} className="text-primary" />
            <div>
              <h3 className="font-semibold">Marketplace Overview</h3>
              <p className="text-xs text-muted-foreground">
                Sample product distribution
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <ProgressItem
              label="Plants & Seeds"
              value="142 products"
              percentage={80}
            />
            <ProgressItem
              label="Fertilizers"
              value="86 products"
              percentage={55}
            />
            <ProgressItem
              label="Gardening Tools"
              value="74 products"
              percentage={45}
            />
            <ProgressItem
              label="Pots & Containers"
              value="54 products"
              percentage={35}
            />
          </div>
        </div>
      </div>

      {/* Growth summary */}
      <div className="rounded-xl border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <ArrowDownRight size={20} className="text-green-600" />
          <h3 className="font-semibold">Platform Growth Summary</h3>
        </div>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Plantive's sample analytics show growth across user registrations,
          community engagement, and marketplace activity. These metrics
          provide an overview of the types of insights administrators can
          monitor once real platform data is connected.
        </p>
      </div>
    </div>
  )
}

export default AdminAnalyticsPage
