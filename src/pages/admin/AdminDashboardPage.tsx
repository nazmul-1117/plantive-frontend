
import {
    Users,
    Sprout,
    ShoppingBag,
    MessageSquare,
    TrendingUp,
    TrendingDown,
    Activity,
    ShieldCheck,
    Clock,
    ArrowUpRight,
} from "lucide-react"

const statistics = [
    {
        title: "Total Users",
        value: "1,284",
        change: "+12.5%",
        positive: true,
        description: "Compared to last month",
        icon: Users,
    },
    {
        title: "Plant Species",
        value: "248",
        change: "+8.2%",
        positive: true,
        description: "Available in catalog",
        icon: Sprout,
    },
    {
        title: "Marketplace Products",
        value: "356",
        change: "+5.4%",
        positive: true,
        description: "Currently listed",
        icon: ShoppingBag,
    },
    {
        title: "Community Posts",
        value: "892",
        change: "-2.1%",
        positive: false,
        description: "Compared to last month",
        icon: MessageSquare,
    },
]

const recentActivities = [
    {
        title: "New user registered",
        description: "A new gardener joined Plantive.",
        time: "10 minutes ago",
        icon: Users,
    },
    {
        title: "New plant species added",
        description: "A plant species was added to the catalog.",
        time: "35 minutes ago",
        icon: Sprout,
    },
    {
        title: "Product listed",
        description: "A new product was added to the marketplace.",
        time: "1 hour ago",
        icon: ShoppingBag,
    },
    {
        title: "Community post created",
        description: "A new gardening discussion was published.",
        time: "2 hours ago",
        icon: MessageSquare,
    },
]

export default function AdminDashboardPage() {
    return (
        <div className="mx-auto max-w-7xl space-y-8">

            {/* Page Heading */}
            <div>
                <div className="flex items-center gap-2 text-sm text-primary">
                    <ShieldCheck size={17} />
                    <span className="font-medium">Administration</span>
                </div>

                <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
                    Dashboard Overview
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                    Monitor Plantive activity and manage your gardening platform.
                </p>
            </div>

            {/* Demo Data Notice */}
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
                These statistics and activities are sample data for the frontend
                demonstration. They are not connected to the backend.
            </div>

            {/* Statistics */}
            <section>
                <div className="mb-4">
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                        Platform Statistics
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        An overview of your platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {statistics.map((stat) => {
                        const Icon = stat.icon
                        const TrendIcon = stat.positive
                            ? TrendingUp
                            : TrendingDown

                        return (
                            <div
                                key={stat.title}
                                className="rounded-xl border border-green-100 bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        {stat.title}
                                    </p>

                                    <div className="rounded-lg bg-green-50 p-2 text-primary">
                                        <Icon size={21} />
                                    </div>
                                </div>

                                <div className="mt-4 flex items-end justify-between gap-2">
                                    <h4 className="font-heading text-3xl font-bold text-foreground">
                                        {stat.value}
                                    </h4>

                                    <span
                                        className={`flex items-center gap-1 text-xs font-semibold ${
                                            stat.positive
                                                ? "text-green-600"
                                                : "text-red-500"
                                        }`}
                                    >
                                        <TrendIcon size={14} />
                                        {stat.change}
                                    </span>
                                </div>

                                <p className="mt-2 text-xs text-muted-foreground">
                                    {stat.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* Dashboard Content */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* Recent Activity */}
                <section className="rounded-xl border border-green-100 bg-white p-6 shadow-sm xl:col-span-2">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h3 className="font-heading text-lg font-semibold text-foreground">
                                Recent Activity
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Latest activities across Plantive.
                            </p>
                        </div>

                        <Activity size={21} className="text-primary" />
                    </div>

                    <div className="space-y-5">
                        {recentActivities.map((activity) => {
                            const Icon = activity.icon

                            return (
                                <div
                                    key={activity.title}
                                    className="flex items-start gap-4"
                                >
                                    <div className="rounded-full bg-green-50 p-2.5 text-primary">
                                        <Icon size={19} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold text-foreground">
                                            {activity.title}
                                        </p>

                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {activity.description}
                                        </p>

                                        <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                                            <Clock size={12} />
                                            {activity.time}
                                        </p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </section>

                {/* Admin Overview */}
                <section className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
                    <div className="mb-5">
                        <h3 className="font-heading text-lg font-semibold text-foreground">
                            Admin Overview
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Your administration workspace.
                        </p>
                    </div>

                    <div className="rounded-xl bg-green-50 p-5">
                        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
                            <ShieldCheck size={23} />
                        </div>

                        <h4 className="font-heading text-lg font-bold text-foreground">
                            Welcome, Administrator!
                        </h4>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Manage users, plant species, marketplace products,
                            and community activities from one place.
                        </p>
                    </div>

                    <div className="mt-5 space-y-4">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">
                                Platform Status
                            </span>
                            <span className="font-semibold text-green-600">
                                Demo Mode
                            </span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">
                                Admin Access
                            </span>
                            <span className="font-semibold text-foreground">
                                Interface Preview
                            </span>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-green-100 pt-4 text-xs text-muted-foreground">
                        <ArrowUpRight size={15} />
                        More management features coming soon.
                    </div>
                </section>
            </div>
        </div>
    )
}
