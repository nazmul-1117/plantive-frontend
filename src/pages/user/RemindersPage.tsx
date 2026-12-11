
import { useEffect, useState } from "react"
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  Clock,
  Droplets,
  Flower2,
  Leaf,
  Pencil,
  Plus,
  Sprout,
  Trash2,
  X,
} from "lucide-react"

import StatusBadge from "@/components/common/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

type ReminderCategory =
  | "Watering"
  | "Fertilizing"
  | "Pruning"
  | "Repotting"

type ReminderPriority = "High" | "Medium" | "Low"

interface Reminder {
  id: number
  title: string
  plantName: string
  category: ReminderCategory
  dueDate: string
  priority: ReminderPriority
  completed: boolean
  notes: string
}

const STORAGE_KEY = "plantive-reminders-demo"

const initialReminders: Reminder[] = [
  {
    id: 1,
    title: "Water your tomato plant",
    plantName: "Tomato Plant",
    category: "Watering",
    dueDate: "2026-12-25",
    priority: "High",
    completed: false,
    notes: "Check soil moisture before watering.",
  },
  {
    id: 2,
    title: "Fertilize the rose plant",
    plantName: "Rose Plant",
    category: "Fertilizing",
    dueDate: "2026-12-26",
    priority: "Medium",
    completed: false,
    notes: "Use suitable organic fertilizer.",
  },
  {
    id: 3,
    title: "Water your basil",
    plantName: "My Basil",
    category: "Watering",
    dueDate: "2026-12-24",
    priority: "High",
    completed: false,
    notes: "Check the top layer of soil.",
  },
  {
    id: 4,
    title: "Inspect aloe vera leaves",
    plantName: "Indoor Aloe",
    category: "Pruning",
    dueDate: "2026-12-27",
    priority: "Low",
    completed: true,
    notes: "Remove dry or damaged leaves if needed.",
  },
]

const emptyForm = {
  title: "",
  plantName: "",
  category: "Watering" as ReminderCategory,
  dueDate: "",
  priority: "Medium" as ReminderPriority,
  notes: "",
}

function loadReminders(): Reminder[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // Use demo reminders if saved data cannot be read.
  }

  return initialReminders
}

function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>(loadReminders)
  const [filter, setFilter] = useState("All")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders))
  }, [reminders])

  const today = new Date().toISOString().split("T")[0]

  const pendingCount = reminders.filter((item) => !item.completed).length
  const completedCount = reminders.filter((item) => item.completed).length
  const overdueCount = reminders.filter(
    (item) => !item.completed && item.dueDate < today,
  ).length

  const filteredReminders = reminders.filter((item) => {
    if (filter === "Pending") return !item.completed
    if (filter === "Completed") return item.completed
    if (filter === "Overdue")
      return !item.completed && item.dueDate < today
    return true
  })

  function openCreateForm() {
    setEditingId(null)
    setForm(emptyForm)
    setIsFormOpen(true)
  }

  function openEditForm(reminder: Reminder) {
    setEditingId(reminder.id)
    setForm({
      title: reminder.title,
      plantName: reminder.plantName,
      category: reminder.category,
      dueDate: reminder.dueDate,
      priority: reminder.priority,
      notes: reminder.notes,
    })
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (editingId !== null) {
      setReminders((current) =>
        current.map((item) =>
          item.id === editingId ? { ...item, ...form } : item,
        ),
      )
    } else {
      const newReminder: Reminder = {
        id: Date.now(),
        ...form,
        completed: false,
      }

      setReminders((current) => [newReminder, ...current])
    }

    closeForm()
  }

  function toggleComplete(id: number) {
    setReminders((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    )
  }

  function handleDelete(id: number) {
    setReminders((current) => current.filter((item) => item.id !== id))
    setDeleteId(null)
  }

  function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  function getCategoryIcon(category: ReminderCategory) {
    if (category === "Watering") return Droplets
    if (category === "Fertilizing") return Sprout
    if (category === "Pruning") return Flower2
    return Leaf
  }

  function getPriorityStyle(priority: ReminderPriority) {
    if (priority === "High")
      return "bg-red-50 text-red-700"
    if (priority === "Medium")
      return "bg-amber-50 text-amber-700"
    return "bg-green-50 text-green-700"
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-primary">
            <Bell size={20} />
            <span className="text-sm font-semibold">Plant Care Planner</span>
          </div>
          <h1 className="mt-2 font-heading text-3xl font-bold">
            Smart Care Reminders
          </h1>
          <p className="mt-2 text-muted-foreground">
            Keep track of your plants' care activities and never miss a task.
          </p>
        </div>

        <Button onClick={openCreateForm}>
          <Plus size={18} />
          Add Reminder
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Total Reminders</p>
              <p className="mt-2 text-3xl font-bold">{reminders.length}</p>
            </div>
            <div className="rounded-xl bg-secondary p-3 text-primary">
              <Bell size={23} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="mt-2 text-3xl font-bold">{pendingCount}</p>
            </div>
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Clock size={23} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="mt-2 text-3xl font-bold">{completedCount}</p>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <CheckCircle2 size={23} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Overdue</p>
              <p className="mt-2 text-3xl font-bold">{overdueCount}</p>
            </div>
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <CalendarDays size={23} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="space-y-5 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-xl font-bold">
                Your Care Schedule
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage your upcoming plant care activities.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Pending", "Completed", "Overdue"].map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    filter === item
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredReminders.length === 0 ? (
              <div className="rounded-xl border border-dashed p-10 text-center">
                <Bell className="mx-auto text-muted-foreground" size={35} />
                <h3 className="mt-3 font-semibold">No reminders found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add a reminder or select another filter.
                </p>
              </div>
            ) : (
              filteredReminders.map((reminder) => {
                const CategoryIcon = getCategoryIcon(reminder.category)
                const isOverdue =
                  !reminder.completed && reminder.dueDate < today

                return (
                  <div
                    key={reminder.id}
                    className="flex flex-col gap-4 rounded-xl border p-4 transition hover:shadow-sm sm:flex-row sm:items-center"
                  >
                    <div className="flex flex-1 items-start gap-3">
                      <div className="rounded-xl bg-secondary p-3 text-primary">
                        <CategoryIcon size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3
                            className={`font-semibold ${
                              reminder.completed
                                ? "text-muted-foreground line-through"
                                : ""
                            }`}
                          >
                            {reminder.title}
                          </h3>

                          {reminder.completed ? (
                            <StatusBadge status="healthy" />
                          ) : isOverdue ? (
                            <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
                              Overdue
                            </span>
                          ) : (
                            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                              Pending
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-sm text-muted-foreground">
                          {reminder.plantName} · {reminder.category}
                        </p>

                        <p className="mt-2 text-xs text-muted-foreground">
                          <CalendarDays className="mr-1 inline" size={13} />
                          Due {formatDate(reminder.dueDate)}
                        </p>

                        {reminder.notes && (
                          <p className="mt-2 text-sm text-muted-foreground">
                            {reminder.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(
                          reminder.priority,
                        )}`}
                      >
                        {reminder.priority} Priority
                      </span>

                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          title={
                            reminder.completed
                              ? "Mark as pending"
                              : "Mark as completed"
                          }
                          onClick={() => toggleComplete(reminder.id)}
                        >
                          <CheckCircle2 size={18} />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          title="Edit reminder"
                          onClick={() => openEditForm(reminder)}
                        >
                          <Pencil size={17} />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          title="Delete reminder"
                          onClick={() => setDeleteId(reminder.id)}
                        >
                          <Trash2 size={17} />
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-background p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold">
                {editingId !== null ? "Edit Reminder" : "Create Reminder"}
              </h2>
              <Button variant="ghost" size="icon" onClick={closeForm}>
                <X size={20} />
              </Button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Reminder Title
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="e.g. Water the tomato plant"
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Plant Name
                </label>
                <input
                  required
                  value={form.plantName}
                  onChange={(event) =>
                    setForm({ ...form, plantName: event.target.value })
                  }
                  placeholder="e.g. Tomato Plant"
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        category: event.target.value as ReminderCategory,
                      })
                    }
                    className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm"
                  >
                    <option>Watering</option>
                    <option>Fertilizing</option>
                    <option>Pruning</option>
                    <option>Repotting</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        priority: event.target.value as ReminderPriority,
                      })
                    }
                    className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm"
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Due Date
                </label>
                <input
                  required
                  type="date"
                  value={form.dueDate}
                  onChange={(event) =>
                    setForm({ ...form, dueDate: event.target.value })
                  }
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(event) =>
                    setForm({ ...form, notes: event.target.value })
                  }
                  placeholder="Additional care instructions..."
                  className="w-full resize-none rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button type="button" variant="outline" onClick={closeForm}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingId !== null ? "Save Changes" : "Create Reminder"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-background p-6 shadow-xl">
            <h2 className="text-lg font-bold">Delete Reminder?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              This reminder will be permanently deleted from your demo data.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={() => handleDelete(deleteId)}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RemindersPage
