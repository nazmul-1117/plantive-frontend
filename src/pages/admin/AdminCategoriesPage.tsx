
import { useMemo, useState } from "react"
import type { FormEvent } from "react"
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  FolderOpen,
  Package,
  CheckCircle2,
  Eye,
  Sprout,
  Flower2,
  Shovel,
  Droplets,
  Leaf,
} from "lucide-react"

interface Category {
  id: number
  name: string
  description: string
  icon: string
  isActive: boolean
}

const STORAGE_KEY = "plantive-admin-categories-demo"

const initialCategories: Category[] = [
  {
    id: 1,
    name: "Seeds",
    description: "Seeds for vegetables, fruits, and flowers.",
    icon: "sprout",
    isActive: true,
  },
  {
    id: 2,
    name: "Tools",
    description: "Essential tools for everyday gardening.",
    icon: "shovel",
    isActive: true,
  },
  {
    id: 3,
    name: "Fertilizer",
    description: "Organic and chemical plant fertilizers.",
    icon: "leaf",
    isActive: true,
  },
  {
    id: 4,
    name: "Pots",
    description: "Decorative and functional plant containers.",
    icon: "flower",
    isActive: true,
  },
  {
    id: 5,
    name: "Soil",
    description: "Potting soil and growing mediums.",
    icon: "droplets",
    isActive: true,
  },
  {
    id: 6,
    name: "Plant Care",
    description: "Products for maintaining healthy plants.",
    icon: "plant",
    isActive: false,
  },
]

const iconOptions = [
  { value: "sprout", label: "Seeds", Icon: Sprout },
  { value: "shovel", label: "Tools", Icon: Shovel },
  { value: "leaf", label: "Leaf", Icon: Leaf },
  { value: "flower", label: "Flower", Icon: Flower2 },
  { value: "droplets", label: "Water", Icon: Droplets },
  { value: "plant", label: "Plant", Icon: FolderOpen },
]

const emptyForm = {
  name: "",
  description: "",
  icon: "sprout",
  isActive: true,
}

function loadCategories(): Category[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed: unknown = JSON.parse(saved)

      if (Array.isArray(parsed)) {
        return parsed as Category[]
      }
    }
  } catch {
    // Use initial demo data if saved data is unavailable.
  }

  return initialCategories
}

function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(loadCategories)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState(emptyForm)

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const matchesSearch =
        category.name.toLowerCase().includes(search.toLowerCase()) ||
        category.description.toLowerCase().includes(search.toLowerCase())

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Active" && category.isActive) ||
        (statusFilter === "Inactive" && !category.isActive)

      return matchesSearch && matchesStatus
    })
  }, [categories, search, statusFilter])

  const activeCount = categories.filter(
    (category) => category.isActive,
  ).length

  const inactiveCount = categories.length - activeCount

  // Sample product counts for this frontend prototype.
  const productCounts: Record<string, number> = {
    Seeds: 42,
    Tools: 28,
    Fertilizer: 35,
    Pots: 19,
    Soil: 16,
    "Plant Care": 12,
  }

  const totalProducts = categories.reduce(
    (total, category) => total + (productCounts[category.name] ?? 0),
    0,
  )

  function saveCategories(updated: Category[]) {
    setCategories(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  function openAddModal() {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  function openEditModal(category: Category) {
    setEditingId(category.id)
    setForm({
      name: category.name,
      description: category.description,
      icon: category.icon,
      isActive: category.isActive,
    })
    setModalOpen(true)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const name = form.name.trim()

    if (!name) return

    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === name.toLowerCase() &&
        category.id !== editingId,
    )

    if (duplicate) {
      window.alert("A category with this name already exists.")
      return
    }

    const updatedCategory: Category = {
      id: editingId ?? Date.now(),
      name,
      description: form.description.trim(),
      icon: form.icon,
      isActive: form.isActive,
    }

    if (editingId !== null) {
      saveCategories(
        categories.map((category) =>
          category.id === editingId ? updatedCategory : category,
        ),
      )
    } else {
      saveCategories([updatedCategory, ...categories])
    }

    setModalOpen(false)
    setForm(emptyForm)
    setEditingId(null)
  }

  function toggleStatus(id: number) {
    saveCategories(
      categories.map((category) =>
        category.id === id
          ? { ...category, isActive: !category.isActive }
          : category,
      ),
    )
  }

  function deleteCategory(id: number) {
    const category = categories.find((item) => item.id === id)

    if (!category) return

    const confirmed = window.confirm(
      `Delete "${category.name}"? This action cannot be undone.`,
    )

    if (!confirmed) return

    saveCategories(categories.filter((item) => item.id !== id))
  }

  function getCategoryIcon(icon: string) {
    const Icon =
      iconOptions.find((item) => item.value === icon)?.Icon ?? FolderOpen

    return <Icon size={23} />
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Category Management
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Organize and manage your marketplace product categories.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* Demo notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <Eye size={19} className="mt-0.5 shrink-0" />
        <p>
          <strong>Demo mode:</strong> Category information is saved in your
          browser's localStorage. Product counts are sample values.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Categories",
            value: categories.length,
            icon: FolderOpen,
          },
          {
            label: "Active Categories",
            value: activeCount,
            icon: CheckCircle2,
          },
          {
            label: "Inactive Categories",
            value: inactiveCount,
            icon: Eye,
          },
          {
            label: "Products in Categories",
            value: totalProducts,
            icon: Package,
          },
        ].map((stat, index) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              style={{ animationDelay: `${index * 80}ms` }}
              className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both rounded-xl border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <div className="rounded-lg bg-secondary p-2 text-primary">
                  <Icon size={19} />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold tabular-nums">
                {stat.value}
              </p>
            </div>
          )
        })}
      </div>

      {/* Search and filters */}
      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search categories..."
              className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-primary"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border bg-background px-3 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-primary"
          >
            <option value="All">All Categories</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Category cards */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Marketplace Categories</h2>
          <span className="text-sm text-muted-foreground">
            {filteredCategories.length} found
          </span>
        </div>

        {filteredCategories.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCategories.map((category, index) => (
              <div
                key={category.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="group animate-in fade-in slide-in-from-bottom-3 fill-mode-both rounded-xl border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    {getCategoryIcon(category.icon)}
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      category.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {category.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {category.name}
                </h3>

                <p className="mt-2 min-h-10 text-sm leading-6 text-muted-foreground">
                  {category.description || "No description provided."}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t pt-4 text-sm text-muted-foreground">
                  <Package size={17} />
                  <span>
                    {productCounts[category.name] ?? 0} sample products
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => openEditModal(category)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    <Pencil size={15} />
                    Edit
                  </button>

                  <button
                    onClick={() => toggleStatus(category.id)}
                    className="rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    {category.isActive ? "Deactivate" : "Activate"}
                  </button>

                  <button
                    onClick={() => deleteCategory(category.id)}
                    aria-label={`Delete ${category.name}`}
                    className="rounded-lg border p-2 text-destructive transition-colors hover:bg-destructive/10"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed bg-card px-5 py-16 text-center">
            <FolderOpen
              size={38}
              className="mx-auto text-muted-foreground"
            />
            <h3 className="mt-4 font-semibold">No categories found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try another search or create a new category.
            </p>
          </div>
        )}
      </div>

      {/* Add/Edit modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setModalOpen(false)
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border bg-card p-6 shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-bottom-3 duration-200">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {editingId !== null ? "Edit Category" : "Create Category"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Enter the category details below.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-2 transition-colors hover:bg-muted"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Category Name
                </label>
                <input
                  required
                  autoFocus
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="e.g. Gardening Accessories"
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Describe this category..."
                  className="w-full resize-none rounded-lg border bg-background px-3 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Category Icon
                </label>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {iconOptions.map(({ value, label, Icon }) => (
                    <button
                      key={value}
                      type="button"
                      title={label}
                      onClick={() => setForm({ ...form, icon: value })}
                      className={`flex flex-col items-center gap-1 rounded-lg border p-3 text-xs transition-all duration-200 hover:border-primary ${
                        form.icon === value
                          ? "border-primary bg-primary/10 text-primary"
                          : "hover:bg-muted"
                      }`}
                    >
                      <Icon size={21} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(event) =>
                    setForm({ ...form, isActive: event.target.checked })
                  }
                  className="size-4 accent-primary"
                />
                <span className="text-sm font-medium">
                  Make this category active
                </span>
              </label>

              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
                >
                  {editingId !== null ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminCategoriesPage
