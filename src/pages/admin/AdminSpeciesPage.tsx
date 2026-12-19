
import { useEffect, useState, type FormEvent } from "react"
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Leaf,
  X,
  Sprout,
  Sun,
  Droplets,
} from "lucide-react"

interface PlantSpecies {
  id: string
  commonName: string
  scientificName: string
  category: string
  sunlight: string
  watering: string
  description: string
}

const STORAGE_KEY = "plantive-admin-species-demo"

const categories = [
  "Vegetable",
  "Herb",
  "Flower",
  "Succulent",
  "Indoor Plant",
  "Fruit",
]

const initialSpecies: PlantSpecies[] = [
  {
    id: "1",
    commonName: "Tomato",
    scientificName: "Solanum lycopersicum",
    category: "Vegetable",
    sunlight: "Full Sun",
    watering: "2–3 times/week",
    description: "A popular garden vegetable that produces juicy fruits.",
  },
  {
    id: "2",
    commonName: "Basil",
    scientificName: "Ocimum basilicum",
    category: "Herb",
    sunlight: "Full Sun",
    watering: "2–3 times/week",
    description: "An aromatic herb commonly used in cooking.",
  },
  {
    id: "3",
    commonName: "Mint",
    scientificName: "Mentha",
    category: "Herb",
    sunlight: "Partial Sun",
    watering: "3–4 times/week",
    description: "A fast-growing aromatic herb with refreshing leaves.",
  },
  {
    id: "4",
    commonName: "Aloe Vera",
    scientificName: "Aloe barbadensis miller",
    category: "Succulent",
    sunlight: "Bright Indirect Light",
    watering: "Every 2–3 weeks",
    description: "A drought-tolerant succulent with thick fleshy leaves.",
  },
  {
    id: "5",
    commonName: "Rose",
    scientificName: "Rosa",
    category: "Flower",
    sunlight: "Full Sun",
    watering: "2–3 times/week",
    description: "A flowering plant known for its beautiful blooms.",
  },
  {
    id: "6",
    commonName: "Snake Plant",
    scientificName: "Dracaena trifasciata",
    category: "Indoor Plant",
    sunlight: "Low to Bright Indirect Light",
    watering: "Every 2–3 weeks",
    description: "A hardy indoor plant that requires little maintenance.",
  },
  {
    id: "7",
    commonName: "Sunflower",
    scientificName: "Helianthus annuus",
    category: "Flower",
    sunlight: "Full Sun",
    watering: "2–3 times/week",
    description: "A tall flowering plant with bright yellow flower heads.",
  },
  {
    id: "8",
    commonName: "Chili Pepper",
    scientificName: "Capsicum annuum",
    category: "Vegetable",
    sunlight: "Full Sun",
    watering: "2–3 times/week",
    description: "A warm-season plant that produces spicy peppers.",
  },
]

const emptyForm = {
  commonName: "",
  scientificName: "",
  category: "Vegetable",
  sunlight: "Full Sun",
  watering: "",
  description: "",
}

function getInitialSpecies(): PlantSpecies[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      return JSON.parse(saved) as PlantSpecies[]
    }
  } catch {
    // Use the sample data if saved data cannot be read.
  }

  return initialSpecies
}

function AdminSpeciesPage() {
  const [species, setSpecies] = useState<PlantSpecies[]>(getInitialSpecies)
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All Categories")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState(emptyForm)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(species))
  }, [species])

  const filteredSpecies = species.filter((plant) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      plant.commonName.toLowerCase().includes(searchText) ||
      plant.scientificName.toLowerCase().includes(searchText)

    const matchesCategory =
      categoryFilter === "All Categories" ||
      plant.category === categoryFilter

    return matchesSearch && matchesCategory
  })

  function openAddModal() {
    setEditingId(null)
    setFormData(emptyForm)
    setIsModalOpen(true)
  }

  function openEditModal(plant: PlantSpecies) {
    setEditingId(plant.id)
    setFormData({
      commonName: plant.commonName,
      scientificName: plant.scientificName,
      category: plant.category,
      sunlight: plant.sunlight,
      watering: plant.watering,
      description: plant.description,
    })
    setIsModalOpen(true)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (editingId) {
      setSpecies((current) =>
        current.map((plant) =>
          plant.id === editingId
            ? { ...plant, ...formData }
            : plant,
        ),
      )
    } else {
      const newPlant: PlantSpecies = {
        id: Date.now().toString(),
        ...formData,
      }

      setSpecies((current) => [newPlant, ...current])
    }

    setIsModalOpen(false)
    setFormData(emptyForm)
    setEditingId(null)
  }

  function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this plant species?",
    )

    if (confirmed) {
      setSpecies((current) =>
        current.filter((plant) => plant.id !== id),
      )
    }
  }

  const categoryCount = new Set(species.map((plant) => plant.category)).size

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Plant Species
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage the plant species catalog available across Plantive.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          <Plus size={18} />
          Add Species
        </button>
      </div>

      {/* Demo Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
        <Leaf size={20} className="mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-semibold">Demo data</p>
          <p className="mt-1 text-xs leading-5">
            Species are currently stored in this browser's local storage.
            Changes are not yet connected to the backend.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total Species</p>
            <Sprout className="text-primary" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold">{species.length}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Species in the catalog
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Categories</p>
            <Leaf className="text-primary" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold">{categoryCount}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Different plant categories
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-sm sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Search Results</p>
            <Search className="text-primary" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold">{filteredSpecies.length}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Species matching your filters
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by common or scientific name..."
            className="h-11 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className="h-11 rounded-lg border bg-background px-4 text-sm outline-none focus:border-primary sm:w-52"
        >
          <option>All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Species Grid */}
      {filteredSpecies.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card px-6 py-14 text-center">
          <Sprout className="mx-auto text-muted-foreground" size={36} />
          <h3 className="mt-4 font-semibold">No species found</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try another search term or category.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredSpecies.map((plant) => (
            <div
              key={plant.id}
              className="flex flex-col rounded-xl border bg-card p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sprout size={25} />
                </div>

                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                  {plant.category}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-semibold">{plant.commonName}</h3>
                <p className="mt-1 text-sm italic text-muted-foreground">
                  {plant.scientificName}
                </p>
              </div>

              <p className="mt-3 min-h-10 text-sm leading-5 text-muted-foreground">
                {plant.description || "No description provided."}
              </p>

              <div className="mt-4 space-y-2 border-t pt-4">
                <div className="flex items-center gap-2 text-sm">
                  <Sun size={16} className="text-amber-500" />
                  <span className="text-muted-foreground">Sunlight:</span>
                  <span className="font-medium">{plant.sunlight}</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Droplets size={16} className="text-blue-500" />
                  <span className="text-muted-foreground">Watering:</span>
                  <span className="font-medium">{plant.watering}</span>
                </div>
              </div>

              <div className="mt-5 flex gap-2 border-t pt-4">
                <button
                  onClick={() => openEditModal(plant)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition hover:bg-secondary"
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(plant.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-destructive/30 px-3 py-2 text-sm font-medium text-destructive transition hover:bg-destructive/10"
                  aria-label={`Delete ${plant.commonName}`}
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-background shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-semibold">
                  {editingId ? "Edit Plant Species" : "Add Plant Species"}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Enter the plant information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Common Name *
                  </label>
                  <input
                    required
                    value={formData.commonName}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        commonName: event.target.value,
                      })
                    }
                    placeholder="e.g. Tomato"
                    className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Scientific Name *
                  </label>
                  <input
                    required
                    value={formData.scientificName}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        scientificName: event.target.value,
                      })
                    }
                    placeholder="e.g. Solanum lycopersicum"
                    className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        category: event.target.value,
                      })
                    }
                    className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:border-primary"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Sunlight *</label>
                  <select
                    required
                    value={formData.sunlight}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        sunlight: event.target.value,
                      })
                    }
                    className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:border-primary"
                  >
                    <option>Full Sun</option>
                    <option>Partial Sun</option>
                    <option>Full Shade</option>
                    <option>Bright Indirect Light</option>
                    <option>Low to Bright Indirect Light</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Watering Frequency *
                </label>
                <input
                  required
                  value={formData.watering}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      watering: event.target.value,
                    })
                  }
                  placeholder="e.g. 2–3 times/week"
                  className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      description: event.target.value,
                    })
                  }
                  placeholder="Write a short description..."
                  rows={3}
                  className="w-full resize-y rounded-lg border bg-background p-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border px-4 py-2.5 text-sm font-medium transition hover:bg-secondary"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                >
                  {editingId ? "Save Changes" : "Add Species"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminSpeciesPage
