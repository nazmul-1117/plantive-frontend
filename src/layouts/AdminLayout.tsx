
import { Link, NavLink, Outlet } from "react-router"

import {
    LayoutDashboard,
    Users,
    Sprout,
    ShoppingBag,
    Tags,
    MessageSquare,
    BarChart3,
    Settings,
    Leaf,
    Bell,
    ShieldCheck,
    Menu,
    X,
    // LogOut,
} from "lucide-react"

import { useState } from "react"

const navigationItems = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
        path: "/admin/dashboard",
    },
    {
        label: "User Management",
        icon: Users,
        path: "/admin/users",
    },
    {
        label: "Plant Species",
        icon: Sprout,
        path: "/admin/species",
    },
    {
        label: "Products",
        icon: ShoppingBag,
        path: "/admin/products",
    },
    {
        label: "Categories",
        icon: Tags,
        path: "/admin/categories",
    },
    {
        label: "Community",
        icon: MessageSquare,
        path: "/admin/community",
    },
    {
        label: "Analytics",
        icon: BarChart3,
        path: "/admin/analytics",
    },
    {
        label: "Settings",
        icon: Settings,
        path: "/admin/settings",
    },
]

export default function AdminLayout() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-[#f8faf7] lg:flex">

            {/* Desktop Sidebar */}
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

                {/* Admin Label */}
                <div className="px-7 pt-6">
                    <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2">
                        <ShieldCheck size={17} className="text-primary" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                            Admin Panel
                        </span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-2 px-4 py-7">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Management
                    </p>

                    {navigationItems.map((item) => {
                        const Icon = item.icon

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                                        isActive
                                            ? "bg-primary text-white shadow-sm"
                                            : "text-muted-foreground hover:bg-green-50 hover:text-primary"
                                    }`
                                }
                            >
                                <Icon size={19} />
                                {item.label}
                            </NavLink>
                        )
                    })}
                </nav>

                {/* Sidebar Bottom */}
                <div className="border-t border-green-100 p-4">
                    <div className="flex items-center gap-3 rounded-xl bg-green-50 p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                            <ShieldCheck size={21} />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-foreground">
                                Administrator
                            </p>
                            <p className="text-xs text-muted-foreground">
                                System Admin
                            </p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Section */}
            <div className="min-w-0 flex-1">

                {/* Header */}
                <header className="flex h-20 items-center justify-between border-b border-green-100 bg-white px-5 sm:px-8">

                    <div className="flex items-center gap-3">

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="rounded-lg border border-green-100 p-2 text-muted-foreground hover:bg-green-50 lg:hidden"
                            aria-label="Toggle admin menu"
                        >
                            {isMobileMenuOpen ? (
                                <X size={21} />
                            ) : (
                                <Menu size={21} />
                            )}
                        </button>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Plantive Administration
                            </p>

                            <h1 className="font-heading text-xl font-bold text-foreground">
                                Admin Workspace
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            aria-label="Notifications"
                            className="rounded-full border border-green-100 p-2.5 text-muted-foreground transition hover:bg-green-50 hover:text-primary"
                        >
                            <Bell size={19} />
                        </button>

                        <div className="hidden items-center gap-2 rounded-xl bg-green-50 p-2 sm:flex">
                            <ShieldCheck size={22} className="text-primary" />
                            <span className="text-sm font-semibold">
                                Admin
                            </span>
                        </div>
                    </div>
                </header>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <nav className="space-y-2 border-b border-green-100 bg-white p-4 lg:hidden">
                        {navigationItems.map((item) => {
                            const Icon = item.icon

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${
                                            isActive
                                                ? "bg-primary text-white"
                                                : "text-muted-foreground hover:bg-green-50"
                                        }`
                                    }
                                >
                                    <Icon size={19} />
                                    {item.label}
                                </NavLink>
                            )
                        })}
                    </nav>
                )}

                {/* Page Content */}
                <main className="p-5 sm:p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}
