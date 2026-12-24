
import { useEffect, useState } from "react"
import {
  Bell,
  Globe,
  Save,
  ShieldCheck,
  Settings,
  Database,
  RotateCcw,
} from "lucide-react"

interface SettingsData {
  platformName: string
  supportEmail: string
  timezone: string
  language: string
  emailNotifications: boolean
  newUserNotifications: boolean
  communityNotifications: boolean
  marketplaceNotifications: boolean
  maintenanceMode: boolean
  allowRegistration: boolean
}

const defaultSettings: SettingsData = {
  platformName: "Plantive",
  supportEmail: "support@plantive.com",
  timezone: "Asia/Dhaka",
  language: "English",
  emailNotifications: true,
  newUserNotifications: true,
  communityNotifications: true,
  marketplaceNotifications: true,
  maintenanceMode: false,
  allowRegistration: true,
}

function AdminSettingsPage() {
  const [settings, setSettings] = useState<SettingsData>(defaultSettings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem("plantive-admin-settings-demo")

      if (stored) {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(stored) as Partial<SettingsData>,
        })
      }
    } catch {
      localStorage.removeItem("plantive-admin-settings-demo")
    }
  }, [])

  const updateSetting = <K extends keyof SettingsData>(
    key: K,
    value: SettingsData[K],
  ) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }))
    setSaved(false)
  }

  const handleSave = () => {
    localStorage.setItem(
      "plantive-admin-settings-demo",
      JSON.stringify(settings),
    )
    setSaved(true)
  }

  const handleReset = () => {
    setSettings(defaultSettings)
    localStorage.removeItem("plantive-admin-settings-demo")
    setSaved(false)
  }

  const Toggle = ({
    label,
    description,
    checked,
    onChange,
  }: {
    label: string
    description: string
    checked: boolean
    onChange: (value: boolean) => void
  }) => (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-primary" : "bg-muted-foreground/30"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  )

  const SectionHeading = ({
    icon: Icon,
    title,
    description,
  }: {
    icon: typeof Settings
    title: string
    description: string
  }) => (
    <div className="mb-5 flex items-center gap-3">
      <div className="rounded-lg bg-primary/10 p-2 text-primary">
        <Icon size={20} />
      </div>
      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Platform Settings
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage general preferences and platform behavior.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>

      {saved && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Settings saved successfully in this browser.
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        {/* General settings */}
        <section className="rounded-xl border bg-card p-5 shadow-sm">
          <SectionHeading
            icon={Globe}
            title="General Settings"
            description="Basic information about your platform."
          />

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Platform Name
              </label>
              <input
                value={settings.platformName}
                onChange={(event) =>
                  updateSetting("platformName", event.target.value)
                }
                className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Support Email
              </label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(event) =>
                  updateSetting("supportEmail", event.target.value)
                }
                className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Timezone
              </label>
              <select
                value={settings.timezone}
                onChange={(event) =>
                  updateSetting("timezone", event.target.value)
                }
                className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="Asia/Dhaka">Asia/Dhaka</option>
                <option value="Asia/Kolkata">Asia/Kolkata</option>
                <option value="Asia/Dubai">Asia/Dubai</option>
                <option value="Europe/London">Europe/London</option>
                <option value="America/New_York">America/New_York</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Platform Language
              </label>
              <select
                value={settings.language}
                onChange={(event) =>
                  updateSetting("language", event.target.value)
                }
                className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option>English</option>
                <option>Bangla</option>
              </select>
            </div>
          </div>
        </section>

        {/* Notification settings */}
        <section className="rounded-xl border bg-card p-5 shadow-sm">
          <SectionHeading
            icon={Bell}
            title="Notification Settings"
            description="Choose which platform events to monitor."
          />

          <div className="divide-y">
            <Toggle
              label="Email Notifications"
              description="Enable platform email notifications."
              checked={settings.emailNotifications}
              onChange={(value) => updateSetting("emailNotifications", value)}
            />

            <Toggle
              label="New User Registrations"
              description="Receive notifications when users register."
              checked={settings.newUserNotifications}
              onChange={(value) => updateSetting("newUserNotifications", value)}
            />

            <Toggle
              label="Community Activity"
              description="Monitor new posts and community activity."
              checked={settings.communityNotifications}
              onChange={(value) => updateSetting("communityNotifications", value)}
            />

            <Toggle
              label="Marketplace Activity"
              description="Monitor marketplace-related activity."
              checked={settings.marketplaceNotifications}
              onChange={(value) => updateSetting("marketplaceNotifications", value)}
            />
          </div>
        </section>

        {/* Security and access */}
        <section className="rounded-xl border bg-card p-5 shadow-sm">
          <SectionHeading
            icon={ShieldCheck}
            title="Security & Access"
            description="Manage basic platform availability."
          />

          <div className="divide-y">
            <Toggle
              label="Allow New Registrations"
              description="Allow visitors to create new accounts."
              checked={settings.allowRegistration}
              onChange={(value) => updateSetting("allowRegistration", value)}
            />

            <Toggle
              label="Maintenance Mode"
              description="Mark the platform as under maintenance."
              checked={settings.maintenanceMode}
              onChange={(value) => updateSetting("maintenanceMode", value)}
            />
          </div>

          <div className="mt-4 rounded-lg bg-secondary/60 p-3 text-xs leading-5 text-muted-foreground">
            These switches currently save demo preferences only. They do not
            enforce registration restrictions or maintenance mode.
          </div>
        </section>

        {/* System information */}
        <section className="rounded-xl border bg-card p-5 shadow-sm">
          <SectionHeading
            icon={Database}
            title="System Information"
            description="Basic information about this frontend."
          />

          <div className="space-y-4">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Application</span>
              <span className="font-medium">Plantive</span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Frontend</span>
              <span className="font-medium">React + TypeScript</span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Build Tool</span>
              <span className="font-medium">Vite</span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Settings Storage</span>
              <span className="font-medium">Browser Local Storage</span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Backend Connection</span>
              <span className="font-medium text-amber-600">Not connected</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminSettingsPage
