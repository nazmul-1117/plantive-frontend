
import { useMemo, useState } from "react"
import {
    Search,
    Users,
    UserCheck,
    UserX,
    Eye,
    X,
    ShieldCheck,
    Mail,
    CalendarDays,
    MapPin,
} from "lucide-react"

interface AdminUser {
    id: number
    name: string
    email: string
    location: string
    joinedAt: string
    status: "active" | "inactive"
    role: "user" | "admin"
}

const initialUsers: AdminUser[] = [
    {
        id: 1,
        name: "Sarah Johnson",
        email: "sarah@example.com",
        location: "New York, USA",
        joinedAt: "2026-12-01",
        status: "active",
        role: "user",
    },
    {
        id: 2,
        name: "Michael Brown",
        email: "michael@example.com",
        location: "London, UK",
        joinedAt: "2026-12-05",
        status: "active",
        role: "user",
    },
    {
        id: 3,
        name: "Emily Davis",
        email: "emily@example.com",
        location: "Toronto, Canada",
        joinedAt: "2026-12-08",
        status: "inactive",
        role: "user",
    },
    {
        id: 4,
        name: "David Wilson",
        email: "david@example.com",
        location: "Dhaka, Bangladesh",
        joinedAt: "2026-12-10",
        status: "active",
        role: "admin",
    },
    {
        id: 5,
        name: "Olivia Martinez",
        email: "olivia@example.com",
        location: "Madrid, Spain",
        joinedAt: "2026-12-12",
        status: "active",
        role: "user",
    },
    {
        id: 6,
        name: "James Anderson",
        email: "james@example.com",
        location: "Sydney, Australia",
        joinedAt: "2026-12-15",
        status: "inactive",
        role: "user",
    },
]

export default function AdminUsersPage() {
    const [users, setUsers] = useState<AdminUser[]>(initialUsers)
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null)

    const activeUsers = users.filter((user) => user.status === "active").length
    const inactiveUsers = users.filter((user) => user.status === "inactive").length

    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const matchesSearch =
                user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                user.email.toLowerCase().includes(searchQuery.toLowerCase())

            const matchesStatus =
                statusFilter === "all" || user.status === statusFilter

            return matchesSearch && matchesStatus
        })
    }, [users, searchQuery, statusFilter])

    const toggleUserStatus = (userId: number) => {
        setUsers((previousUsers) =>
            previousUsers.map((user) =>
                user.id === userId
                    ? {
                          ...user,
                          status: user.status === "active" ? "inactive" : "active",
                      }
                    : user
            )
        )

        if (selectedUser?.id === userId) {
            setSelectedUser((previousUser) =>
                previousUser
                    ? {
                          ...previousUser,
                          status:
                              previousUser.status === "active"
                                  ? "inactive"
                                  : "active",
                      }
                    : null
            )
        }
    }

    return (
        <div className="mx-auto max-w-7xl space-y-8">

            {/* Page Header */}
            <div>
                <div className="flex items-center gap-2 text-sm text-primary">
                    <ShieldCheck size={17} />
                    <span className="font-medium">Administration</span>
                </div>

                <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
                    User Management
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                    View, search, and manage Plantive platform users.
                </p>
            </div>

            {/* Demo Notice */}
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
                These are sample users. Changes are temporary and will reset
                when the page is refreshed.
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

                <StatCard
                    title="Total Users"
                    value={users.length}
                    icon={<Users size={21} />}
                />

                <StatCard
                    title="Active Users"
                    value={activeUsers}
                    icon={<UserCheck size={21} />}
                />

                <StatCard
                    title="Inactive Users"
                    value={inactiveUsers}
                    icon={<UserX size={21} />}
                />
            </div>

            {/* User Table */}
            <section className="overflow-hidden rounded-xl border border-green-100 bg-white shadow-sm">

                {/* Search and Filter */}
                <div className="flex flex-col gap-4 border-b border-green-100 p-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h3 className="font-heading text-lg font-semibold text-foreground">
                            All Users
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {filteredUsers.length} users found
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative">
                            <Search
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                            />

                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(event) => setSearchQuery(event.target.value)}
                                placeholder="Search users..."
                                className="w-full rounded-lg border border-green-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:w-64"
                            />
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(event) => setStatusFilter(event.target.value)}
                            className="rounded-lg border border-green-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary"
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left">
                        <thead className="bg-green-50/70">
                            <tr className="text-xs uppercase tracking-wider text-muted-foreground">
                                <th className="px-5 py-4 font-semibold">User</th>
                                <th className="px-5 py-4 font-semibold">Location</th>
                                <th className="px-5 py-4 font-semibold">Joined</th>
                                <th className="px-5 py-4 font-semibold">Role</th>
                                <th className="px-5 py-4 font-semibold">Status</th>
                                <th className="px-5 py-4 text-right font-semibold">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-green-100">
                            {filteredUsers.map((user) => (
                                <tr
                                    key={user.id}
                                    className="transition hover:bg-green-50/40"
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 font-semibold text-primary">
                                                {user.name
                                                    .split(" ")
                                                    .map((part) => part[0])
                                                    .join("")}
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-foreground">
                                                    {user.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {user.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-muted-foreground">
                                        {user.location}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-muted-foreground">
                                        {new Date(user.joinedAt).toLocaleDateString()}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium capitalize text-primary">
                                            {user.role}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                                user.status === "active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-gray-100 text-gray-600"
                                            }`}
                                        >
                                            {user.status}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setSelectedUser(user)}
                                                aria-label={`View ${user.name}`}
                                                className="rounded-lg border border-green-100 p-2 text-muted-foreground transition hover:bg-green-50 hover:text-primary"
                                            >
                                                <Eye size={16} />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => toggleUserStatus(user.id)}
                                                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                                                    user.status === "active"
                                                        ? "bg-red-50 text-red-600 hover:bg-red-100"
                                                        : "bg-green-50 text-green-700 hover:bg-green-100"
                                                }`}
                                            >
                                                {user.status === "active"
                                                    ? "Deactivate"
                                                    : "Activate"}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-5 py-12 text-center text-sm text-muted-foreground"
                                    >
                                        No users found. Try another search or filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* User Details Modal */}
            {selectedUser && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
                    onClick={() => setSelectedUser(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="user-details-title"
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <h3
                                id="user-details-title"
                                className="font-heading text-xl font-bold"
                            >
                                User Details
                            </h3>

                            <button
                                type="button"
                                onClick={() => setSelectedUser(null)}
                                aria-label="Close user details"
                                className="rounded-lg p-2 text-muted-foreground hover:bg-green-50"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="mb-6 flex flex-col items-center">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-primary">
                                {selectedUser.name
                                    .split(" ")
                                    .map((part) => part[0])
                                    .join("")}
                            </div>

                            <h4 className="mt-3 text-lg font-bold">
                                {selectedUser.name}
                            </h4>

                            <span className="mt-1 text-sm capitalize text-muted-foreground">
                                {selectedUser.role}
                            </span>
                        </div>

                        <div className="space-y-4">
                            <DetailRow
                                icon={<Mail size={17} />}
                                label="Email"
                                value={selectedUser.email}
                            />

                            <DetailRow
                                icon={<MapPin size={17} />}
                                label="Location"
                                value={selectedUser.location}
                            />

                            <DetailRow
                                icon={<CalendarDays size={17} />}
                                label="Joined"
                                value={new Date(
                                    selectedUser.joinedAt
                                ).toLocaleDateString()}
                            />

                            <DetailRow
                                icon={<UserCheck size={17} />}
                                label="Status"
                                value={selectedUser.status}
                            />
                        </div>

                        <button
                            type="button"
                            onClick={() => toggleUserStatus(selectedUser.id)}
                            className={`mt-6 w-full rounded-lg py-3 text-sm font-semibold transition ${
                                selectedUser.status === "active"
                                    ? "bg-red-50 text-red-600 hover:bg-red-100"
                                    : "bg-primary text-white hover:bg-primary/90"
                            }`}
                        >
                            {selectedUser.status === "active"
                                ? "Deactivate User"
                                : "Activate User"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

function StatCard({
    title,
    value,
    icon,
}: {
    title: string
    value: number
    icon: React.ReactNode
}) {
    return (
        <div className="rounded-xl border border-green-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                    {title}
                </p>

                <div className="rounded-lg bg-green-50 p-2 text-primary">
                    {icon}
                </div>
            </div>

            <p className="mt-4 font-heading text-3xl font-bold text-foreground">
                {value}
            </p>
        </div>
    )
}

function DetailRow({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode
    label: string
    value: string
}) {
    return (
        <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-2 text-primary">
                {icon}
            </div>

            <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="break-words text-sm font-medium text-foreground capitalize">
                    {value}
                </p>
            </div>
        </div>
    )
}
