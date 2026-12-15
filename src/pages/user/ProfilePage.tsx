import { useState, useEffect, type FormEvent } from "react"
import {
    User,
    Mail,
    Phone,
    Lock,
    Leaf,
    Droplets,
    Bell,
    Save,
    Camera,
    CheckCircle2,
    Sprout,
    Flower2,
    Apple,
    Home,
} from "lucide-react"

interface ProfileData {
    name: string
    email: string
    phone: string
    experienceLevel: "beginner" | "intermediate" | "expert"
    interests: string[]
    notifications: {
        wateringReminders: boolean
        pestAlerts: boolean
        communityUpdates: boolean
        newsletter: boolean
    }
    currentPassword: string
    newPassword: string
    confirmPassword: string
}

const STORAGE_KEY = "plantive_profile_demo"

const defaultProfile: ProfileData = {
    name: "Plantive User",
    email: "gardener@plantive.com",
    phone: "+1 (555) 123-4567",
    experienceLevel: "intermediate",
    interests: ["indoor", "herbs"],
    notifications: {
        wateringReminders: true,
        pestAlerts: true,
        communityUpdates: false,
        newsletter: true,
    },
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
}

const gardeningInterestsOptions = [
    { id: "indoor", label: "Indoor Plants", icon: Home },
    { id: "vegetables", label: "Vegetables", icon: Apple },
    { id: "herbs", label: "Herbs", icon: Leaf },
    { id: "flowers", label: "Flowers", icon: Flower2 },
    { id: "succulents", label: "Succulents", icon: Sprout },
]

export default function ProfilePage() {
    const [profile, setProfile] = useState<ProfileData>(defaultProfile)
    const [isSaved, setIsSaved] = useState(false)

    useEffect(() => {
        const savedProfile = localStorage.getItem(STORAGE_KEY)
        if (!savedProfile) return

        try {
            const parsed = JSON.parse(savedProfile) as Partial<ProfileData>
            setProfile((prev) => ({
                ...prev,
                ...parsed,
                interests: Array.isArray(parsed.interests) ? parsed.interests : prev.interests,
                notifications: {
                    ...prev.notifications,
                    ...(parsed.notifications ?? {}),
                },
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            }))
        } catch (error) {
            console.error("Failed to parse profile from localStorage", error)
        }
    }, [])

    const handleSave = (e: FormEvent) => {
        e.preventDefault()

        const sanitizedProfile: ProfileData = {
            ...profile,
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitizedProfile))
        setProfile(sanitizedProfile)
        setIsSaved(true)

        setTimeout(() => setIsSaved(false), 3000)
    }

    const toggleInterest = (interestId: string) => {
        setProfile((prev) => {
            const exists = prev.interests.includes(interestId)
            return {
                ...prev,
                interests: exists
                    ? prev.interests.filter((i) => i !== interestId)
                    : [...prev.interests, interestId],
            }
        })
    }

    const toggleNotification = (key: keyof ProfileData["notifications"]) => {
        setProfile((prev) => ({
            ...prev,
            notifications: {
                ...prev.notifications,
                [key]: !prev.notifications[key],
            },
        }))
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-heading text-2xl font-bold text-foreground">
                        Profile & Settings
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Manage your account details, gardening preferences, and notifications.
                    </p>
                </div>
                {isSaved && (
                    <div className="flex items-center gap-2 rounded-lg bg-green-100 px-4 py-2 text-sm font-medium text-green-800 animate-in fade-in slide-in-from-right-4">
                        <CheckCircle2 size={16} />
                        Changes saved successfully!
                    </div>
                )}
            </div>

            <form onSubmit={handleSave} className="space-y-8">
                {/* 1. Profile Information */}
                <section className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
                    <h2 className="flex items-center gap-2 font-heading text-lg font-semibold text-foreground mb-6">
                        <User size={20} className="text-primary" />
                        Profile Information
                    </h2>

                    <div className="flex flex-col sm:flex-row gap-8">
                        {/* Avatar Placeholder */}
                        <div className="flex flex-col items-center gap-3">
                            <div className="relative h-24 w-24 rounded-full bg-green-100 flex items-center justify-center border-2 border-dashed border-green-200">
                                <User size={40} className="text-primary/60" />
                                <button
                                    type="button"
                                    className="absolute bottom-0 right-0 rounded-full bg-primary p-1.5 text-white shadow-md hover:bg-primary/90 transition"
                                    aria-label="Upload profile picture"
                                >
                                    <Camera size={14} />
                                </button>
                            </div>
                            <span className="text-xs font-medium text-muted-foreground">
                                JPG, GIF or PNG. Max 2MB.
                            </span>
                        </div>

                        {/* Form Fields */}
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Full Name</label>
                                <div className="relative">
                                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input
                                        type="text"
                                        value={profile.name}
                                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                        className="w-full rounded-lg border border-green-200 bg-white px-9 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                                        placeholder="Your name"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Email Address</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input
                                        type="email"
                                        value={profile.email}
                                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                        className="w-full rounded-lg border border-green-200 bg-white px-9 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                                        placeholder="you@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 sm:col-span-2">
                                <label className="text-sm font-medium text-foreground">Phone Number</label>
                                <div className="relative">
                                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input
                                        type="tel"
                                        value={profile.phone}
                                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                        className="w-full rounded-lg border border-green-200 bg-white px-9 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. Gardening Preferences */}
                <section className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
                    <h2 className="flex items-center gap-2 font-heading text-lg font-semibold text-foreground mb-6">
                        <Leaf size={20} className="text-primary" />
                        Gardening Preferences
                    </h2>

                    <div className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-foreground">Experience Level</label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {(["beginner", "intermediate", "expert"] as const).map((level) => (
                                    <label
                                        key={level}
                                        className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
                                            profile.experienceLevel === level
                                                ? "border-primary bg-green-50 text-primary"
                                                : "border-green-200 bg-white hover:border-green-300"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="experience"
                                            value={level}
                                            checked={profile.experienceLevel === level}
                                            onChange={(e) =>
                                                setProfile({
                                                    ...profile,
                                                    experienceLevel: e.target.value as ProfileData["experienceLevel"],
                                                })
                                            }
                                            className="accent-primary"
                                        />
                                        <span className="text-sm font-medium capitalize">{level}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium text-foreground">Gardening Interests</label>
                            <div className="flex flex-wrap gap-3">
                                {gardeningInterestsOptions.map((option) => {
                                    const Icon = option.icon
                                    const isSelected = profile.interests.includes(option.id)
                                    return (
                                        <button
                                            key={option.id}
                                            type="button"
                                            onClick={() => toggleInterest(option.id)}
                                            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                                                isSelected
                                                    ? "border-primary bg-primary text-white"
                                                    : "border-green-200 bg-white text-muted-foreground hover:border-green-300 hover:bg-green-50"
                                            }`}
                                        >
                                            <Icon size={16} />
                                            {option.label}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Notification Preferences */}
                <section className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
                    <h2 className="flex items-center gap-2 font-heading text-lg font-semibold text-foreground mb-6">
                        <Bell size={20} className="text-primary" />
                        Notification Preferences
                    </h2>

                    <div className="space-y-4">
                        {[
                            { key: "wateringReminders", label: "Watering Reminders", desc: "Get notified when your plants need water.", icon: Droplets },
                            { key: "pestAlerts", label: "Pest & Disease Alerts", desc: "Warnings about common plant health issues.", icon: Leaf },
                            { key: "communityUpdates", label: "Community Updates", desc: "New posts or replies in the Plantive community.", icon: User },
                            { key: "newsletter", label: "Plantive Newsletter", desc: "Monthly tips, tricks, and new product releases.", icon: Mail },
                        ].map((item) => {
                            const Icon = item.icon
                            const isActive = profile.notifications[item.key as keyof ProfileData["notifications"]]
                            return (
                                <div
                                    key={item.key}
                                    className="flex items-start justify-between gap-4 rounded-lg border border-green-100 bg-green-50/50 p-4"
                                >
                                    <div className="flex gap-3">
                                        <div className={`mt-0.5 rounded-full p-1.5 ${isActive ? "bg-primary/10 text-primary" : "bg-gray-100 text-muted-foreground"}`}>
                                            <Icon size={18} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-foreground">{item.label}</p>
                                            <p className="text-xs text-muted-foreground">{item.desc}</p>
                                        </div>
                                    </div>
                                    <label className="relative inline-flex cursor-pointer items-center">
                                        <input
                                            type="checkbox"
                                            checked={isActive}
                                            onChange={() => toggleNotification(item.key as keyof ProfileData["notifications"])}
                                            className="peer sr-only"
                                        />
                                        <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/20"></div>
                                    </label>
                                </div>
                            )
                        })}
                    </div>
                </section>

                {/* 4. Account Settings (Demo) */}
                <section className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
                    <h2 className="flex items-center gap-2 font-heading text-lg font-semibold text-foreground mb-6">
                        <Lock size={20} className="text-primary" />
                        Account Settings
                    </h2>

                    <div className="max-w-md space-y-4">
                        <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800 flex gap-2">
                            <Lock size={14} className="shrink-0 mt-0.5" />
                            <span>This is a demo interface. Passwords are not actually changed or saved to a backend.</span>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Current Password</label>
                            <input
                                type="password"
                                value={profile.currentPassword}
                                onChange={(e) => setProfile({ ...profile, currentPassword: e.target.value })}
                                className="w-full rounded-lg border border-green-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                                placeholder="••••••••"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">New Password</label>
                            <input
                                type="password"
                                value={profile.newPassword}
                                onChange={(e) => setProfile({ ...profile, newPassword: e.target.value })}
                                className="w-full rounded-lg border border-green-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                                placeholder="••••••••"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Confirm New Password</label>
                            <input
                                type="password"
                                value={profile.confirmPassword}
                                onChange={(e) => setProfile({ ...profile, confirmPassword: e.target.value })}
                                className="w-full rounded-lg border border-green-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                </section>

                {/* Save Button */}
                <div className="flex justify-end pt-4 pb-8">
                    <button
                        type="submit"
                        className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90 hover:shadow-md active:scale-[0.98]"
                    >
                        <Save size={18} />
                        Save All Changes
                    </button>
                </div>
            </form>
        </div>
    )
}