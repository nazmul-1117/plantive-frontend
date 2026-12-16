import { Link, NavLink, Outlet } from "react-router"
import {
    LayoutDashboard,
    Sprout,
    Flower2,
    Bell,
    Bot,
    Users,
    ShoppingBag,
    Leaf,
    CircleUserRound,
    Settings,
    ChevronRight,
} from "lucide-react"

const navigationItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "My Gardens", icon: Sprout, path: "/gardens" },
    { label: "Plant Health", icon: Flower2, path: "/plant-health" },
    { label: "Reminders", icon: Bell, path: "/reminders" },
    { label: "GreenMind AI", icon: Bot, path: "/greenmind" },
    { label: "Community", icon: Users, path: "/community" },
    { label: "Marketplace", icon: ShoppingBag, path: "/marketplace" },
]

function UserLayout() {

    const savedProfile = localStorage.getItem("plantive_profile_demo")

    let userName = "Plantive User"

    if (savedProfile) {
        try {
            const parsedProfile = JSON.parse(savedProfile)
            userName = parsedProfile.name || "Plantive User"
        } catch {
            userName = "Plantive User"
        }
    }

    return (
        <div className="min-h-screen bg-[#f8faf7] lg:flex">

            {/* Sidebar */}
            <aside className="hidden w-64 shrink-0 flex-col border-r border-green-100 bg-white lg:flex">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex h-20 items-center gap-3 border-b border-green-100 px-7"
                >
                    <div className="rounded-xl bg-primary p-2 text-white">
                        <Leaf size={23} />
                    </div>

                    <span className="font-heading text-2xl font-bold text-primary">
                        Plantive
                    </span>
                </Link>

                {/* Navigation */}
                <nav className="flex-1 space-y-2 px-4 py-7">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Workspace
                    </p>

                    {navigationItems.map((item) => {
                        const Icon = item.icon

                        return item.path ? (
                            <NavLink
                                key={item.label}
                                to={item.path}
                                end
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${isActive
                                        ? "bg-primary text-white shadow-sm"
                                        : "text-muted-foreground hover:bg-green-50 hover:text-primary"
                                    }`
                                }
                            >
                                <Icon size={19} />
                                {item.label}
                            </NavLink>
                        ) : (
                            <div
                                key={item.label}
                                className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted-foreground/60"
                            >
                                <Icon size={19} />
                                <span>{item.label}</span>
                                <span className="ml-auto text-[10px]">Soon</span>
                            </div>
                        )
                    })}

                </nav>

                {/* Sidebar bottom - NOW CLICKABLE */}
                <div className="border-t border-green-100 p-4">
                    <Link
                        to="/profile"
                        className="group flex items-center gap-3 rounded-xl bg-green-50 p-3 transition hover:bg-green-100"
                    >
                        <CircleUserRound className="text-primary transition group-hover:scale-105" size={34} />

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-foreground">
                                {userName}
                            </p>
                            <p className="text-xs text-muted-foreground group-hover:text-primary">
                                Profile & Settings
                            </p>
                        </div>

                        <Settings size={17} className="text-muted-foreground transition group-hover:text-primary" />
                    </Link>
                </div>
            </aside>

            {/* Main section */}
            <div className="min-w-0 flex-1">

                {/* Header */}
                <header className="flex h-20 items-center justify-between border-b border-green-100 bg-white px-5 sm:px-8">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Welcome to Plantive
                        </p>
                        <h1 className="font-heading text-xl font-bold text-foreground">
                            Your Garden Workspace
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            aria-label="Notifications"
                            className="rounded-full border border-green-100 p-2.5 text-muted-foreground transition hover:bg-green-50 hover:text-primary"
                        >
                            <Bell size={19} />
                        </button>

                        {/* Header User Section - NOW CLICKABLE */}
                        <Link
                            to="/profile"
                            className="group hidden items-center gap-2 rounded-xl p-1.5 pr-3 transition hover:bg-green-50 sm:flex"
                        >
                            <CircleUserRound size={34} className="text-primary transition group-hover:scale-105" />
                            <div>
                                <p className="text-sm font-semibold">{userName}</p>
                                <p className="text-xs text-muted-foreground group-hover:text-primary">Profile & Settings</p>
                            </div>
                            <ChevronRight size={16} className="text-muted-foreground transition group-hover:text-primary" />
                        </Link>
                    </div>
                </header>

                {/* Mobile navigation */}
                <nav className="flex gap-2 overflow-x-auto border-b border-green-100 bg-white px-4 py-3 lg:hidden">
                    <NavLink
                        to="/dashboard"
                        end
                        className={({ isActive }) =>
                            `shrink-0 rounded-lg px-4 py-2 text-sm font-medium ${isActive
                                ? "bg-primary text-white"
                                : "bg-green-50 text-muted-foreground"
                            }`
                        }
                    >
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/gardens"
                        end
                        className={({ isActive }) =>
                            `shrink-0 rounded-lg px-4 py-2 text-sm font-medium ${isActive
                                ? "bg-primary text-white"
                                : "bg-green-50 text-muted-foreground"
                            }`
                        }
                    >
                        My Gardens
                    </NavLink>

                    <NavLink
                        to="/plant-health"
                        className={({ isActive }) =>
                            `shrink-0 rounded-lg px-4 py-2 text-sm font-medium ${isActive
                                ? "bg-primary text-white"
                                : "bg-green-50 text-muted-foreground"
                            }`
                        }
                    >
                        Plant Health
                    </NavLink>

                    <NavLink
                        to="/profile"
                        className={({ isActive }) =>
                            `shrink-0 rounded-lg px-4 py-2 text-sm font-medium ${isActive
                                ? "bg-primary text-white"
                                : "bg-green-50 text-muted-foreground"
                            }`
                        }
                    >
                        Profile
                    </NavLink>
                </nav>

                {/* Page content */}
                <main className="p-5 sm:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default UserLayout