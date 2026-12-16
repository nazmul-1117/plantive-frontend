
import {
  Sprout,
  Flower2,
  Droplets,
  Bell,
  ArrowUpRight,
  Plus,
  Sun,
  CloudSun,
} from "lucide-react"
import PageTransition from "@/components/PageTransition"

const statistics = [
  {
    title: "Total Gardens",
    value: "3",
    description: "Your personal gardens",
    icon: Sprout,
  },
  {
    title: "Total Plants",
    value: "24",
    description: "Plants across all gardens",
    icon: Flower2,
  },
  {
    title: "Need Watering",
    value: "5",
    description: "Plants need your attention",
    icon: Droplets,
  },
  {
    title: "Pending Tasks",
    value: "8",
    description: "Upcoming gardening tasks",
    icon: Bell,
  },
]

const recentActivities = [
  {
    title: "Watered Monstera",
    description: "Living Room Garden",
    time: "Today, 9:30 AM",
  },
  {
    title: "Added a new plant",
    description: "Snake Plant · Rooftop Garden",
    time: "Yesterday",
  },
  {
    title: "Completed fertilizing",
    description: "Vegetable Garden",
    time: "Yesterday",
  },
]

function DashboardPage() {
  return (
    <PageTransition>
      <div className="space-y-8">

        {/* Welcome section */}
        <section className="flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-r from-green-800 to-green-600 p-7 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-green-100">
              Thursday, December 24, 2026
            </p>

            <h2 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">
              Good day, Gardener! 🌱
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-green-100">
              Your garden is waiting for a little care.
              Let's make today a great day for growing.
            </p>
          </div>

          <button
            type="button"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-green-800 transition hover:bg-green-50"
          >
            <Plus size={18} />
            Add a Plant
          </button>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-5">
            <h2 className="font-heading text-xl font-bold">
              Garden Overview
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A quick look at your gardening activity.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((stat) => {
              const Icon = stat.icon

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>

                    <div className="rounded-xl bg-green-50 p-3 text-primary">
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="mt-4 font-heading text-3xl font-bold">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Lower dashboard sections */}
        <div className="grid gap-6 xl:grid-cols-3">

          {/* Recent activity */}
          <section className="rounded-2xl border border-green-100 bg-white p-6 xl:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-heading text-lg font-bold">
                  Recent Activity
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  What's happening in your garden?
                </p>
              </div>

              <ArrowUpRight size={20} className="text-muted-foreground" />
            </div>

            <div className="space-y-5">
              {recentActivities.map((activity) => (
                <div
                  key={activity.title}
                  className="flex items-start gap-4"
                >
                  <div className="rounded-xl bg-green-50 p-3 text-primary">
                    <Sprout size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {activity.description}
                    </p>
                  </div>

                  <span className="shrink-0 text-xs text-muted-foreground">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Weather placeholder */}
          <section className="rounded-2xl border border-green-100 bg-white p-6">
            <div className="flex items-center gap-2">
              <Sun className="text-amber-500" size={21} />
              <h2 className="font-heading text-lg font-bold">
                Garden Weather
              </h2>
            </div>

            <div className="mt-7 text-center">
              <CloudSun size={55} className="mx-auto text-amber-500" />

              <p className="mt-4 font-heading text-4xl font-bold">
                28°C
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Partly Cloudy
              </p>

              <p className="mt-4 rounded-xl bg-green-50 p-3 text-xs leading-5 text-primary">
                Sample weather information.
                Live weather integration will come later.
              </p>
            </div>
          </section>
        </div>

      </div>
    </PageTransition>
  )
}

export default DashboardPage
