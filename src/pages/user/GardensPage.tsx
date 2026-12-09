import { useEffect, useState, type FormEvent } from "react"
import { Link } from "react-router"
import {
    Sprout,
    MapPin,
    Flower2,
    Sun,
    Plus,
    X,
    Pencil,
    Trash2,
} from "lucide-react"

interface Garden {
    id: number
    name: string
    type: string
    location: string
    plants: number
    description: string
    image: string
}

const STORAGE_KEY = "plantive-gardens-demo"

const defaultGardenImage =
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=85"

const initialGardens: Garden[] = [
    {
        id: 1,
        name: "Balcony Herb Box",
        type: "Herb Garden",
        location: "South Balcony",
        plants: 4,
        description: "Starter demo garden until connected to FastAPI.",
        image: defaultGardenImage,
    },
]

function loadInitialGardens(): Garden[] {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (!saved) return initialGardens
        const parsed = JSON.parse(saved)
        return Array.isArray(parsed) ? (parsed as Garden[]) : initialGardens
    } catch {
        return initialGardens
    }
}

function GardensPage() {
    const [gardens, setGardens] = useState<Garden[]>(loadInitialGardens)
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [editingGardenId, setEditingGardenId] = useState<number | null>(null)
    const [gardenToDelete, setGardenToDelete] = useState<Garden | null>(null)

    const [name, setName] = useState("")
    const [type, setType] = useState("Outdoor Garden")
    const [location, setLocation] = useState("")
    const [description, setDescription] = useState("")

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(gardens))
        } catch {
            // Ignore storage quota or private-mode write errors in demo mode
        }
    }, [gardens])

    function resetForm() {
        setName("")
        setType("Outdoor Garden")
        setLocation("")
        setDescription("")
    }

    function openCreateModal() {
        resetForm()
        setEditingGardenId(null)
        setIsFormOpen(true)
    }

    function closeForm() {
        resetForm()
        setEditingGardenId(null)
        setIsFormOpen(false)
    }

    function handleSaveGarden(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const trimmedName = name.trim()
        const trimmedLocation = location.trim()

        if (!trimmedName || !trimmedLocation) return

        if (editingGardenId !== null) {
            setGardens((currentGardens) =>
                currentGardens.map((garden) =>
                    garden.id === editingGardenId
                        ? {
                            ...garden,
                            name: trimmedName,
                            type,
                            location: trimmedLocation,
                            description:
                                description.trim() || "Your garden is ready to grow.",
                        }
                        : garden
                )
            )
        } else {
            const newGarden: Garden = {
                id: Date.now(),
                name: trimmedName,
                type,
                location: trimmedLocation,
                plants: 0,
                description:
                    description.trim() || "Your new garden is ready to grow.",
                image: defaultGardenImage,
            }

            setGardens((currentGardens) => [...currentGardens, newGarden])
        }

        closeForm()
    }

    function handleEditGarden(garden: Garden) {
        setEditingGardenId(garden.id)
        setName(garden.name)
        setType(garden.type)
        setLocation(garden.location)
        setDescription(garden.description)
        setIsFormOpen(true)
    }

    function handleDeleteGarden() {
        if (!gardenToDelete) return

        setGardens((currentGardens) =>
            currentGardens.filter(
                (garden) => garden.id !== gardenToDelete.id
            )
        )

        setGardenToDelete(null)
    }

    return (
        <div className="space-y-8">
            {/* Page heading */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="font-heading text-2xl font-bold">My Gardens</h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Organize and keep track of all your personal gardens.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90"
                >
                    <Plus size={19} />
                    Add Garden
                </button>
            </section>

            {/* Summary */}
            <section className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-green-100 bg-white p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-primary">
                            <Sprout size={22} />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Total Gardens</p>
                            <p className="text-2xl font-bold">{gardens.length}</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-green-100 bg-white p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-primary">
                            <Flower2 size={22} />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Total Plants</p>
                            <p className="text-2xl font-bold">
                                {gardens.reduce((total, garden) => total + garden.plants, 0)}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Garden cards */}
            <section>
                <div className="mb-5">
                    <h2 className="font-heading text-xl font-bold">
                        Your Garden Collection
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Explore your gardening spaces.
                    </p>
                </div>

                {gardens.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-green-200 bg-white p-12 text-center">
                        <Sprout className="mx-auto text-primary" size={40} />
                        <h3 className="mt-4 font-heading text-lg font-bold">
                            No gardens yet
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Create your first garden to get started.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {gardens.map((garden) => (
                            <article
                                key={garden.id}
                                className="group overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <Link to={`/gardens/${garden.id}`} className="block h-full">
                                        <img
                                            src={garden.image}
                                            alt={garden.name}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    </Link>

                                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur">
                                        {garden.type}
                                    </span>
                                </div>

                                <div className="p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="font-heading text-lg font-bold">
                                            <Link
                                                to={`/gardens/${garden.id}`}
                                                className="transition hover:text-primary"
                                            >
                                                {garden.name}
                                            </Link>
                                        </h3>
                                        <div className="flex items-center gap-1">
                                            <button
                                                type="button"
                                                onClick={() => handleEditGarden(garden)}
                                                aria-label={`Edit ${garden.name}`}
                                                className="rounded-lg p-2 text-muted-foreground transition hover:bg-green-50 hover:text-primary"
                                            >
                                                <Pencil size={19} />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setGardenToDelete(garden)}
                                                aria-label={`Delete ${garden.name}`}
                                                className="rounded-lg p-2 text-muted-foreground transition hover:bg-red-50 hover:text-red-600"
                                            >
                                                <Trash2 size={19} />
                                            </button>
                                        </div>
                                    </div>

                                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                        {garden.description}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-green-100 pt-4">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <MapPin size={16} />
                                            {garden.location}
                                        </div>

                                        <div className="flex items-center gap-2 text-sm font-medium text-primary">
                                            <Sun size={16} />
                                            {garden.plants} Plants
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            {/* Create / Edit Garden Modal */}
            {isFormOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
                    onClick={closeForm}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="create-garden-title"
                        className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl sm:p-8"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2
                                    id="create-garden-title"
                                    className="font-heading text-xl font-bold"
                                >
                                    {editingGardenId !== null ? "Edit Garden" : "Create New Garden"}
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Add details about your gardening space.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeForm}
                                aria-label="Close form"
                                className="rounded-lg p-2 text-muted-foreground transition hover:bg-green-50 hover:text-primary"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSaveGarden} className="space-y-5">
                            <div>
                                <label
                                    htmlFor="garden-name"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Garden Name *
                                </label>
                                <input
                                    id="garden-name"
                                    type="text"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    placeholder="e.g. My Rooftop Garden"
                                    required
                                    maxLength={100}
                                    className="h-11 w-full rounded-lg border border-input bg-white px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="garden-type"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Garden Type *
                                </label>
                                <select
                                    id="garden-type"
                                    value={type}
                                    onChange={(event) => setType(event.target.value)}
                                    required
                                    className="h-11 w-full rounded-lg border border-input bg-white px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                                >
                                    <option>Outdoor Garden</option>
                                    <option>Indoor Garden</option>
                                    <option>Vegetable Garden</option>
                                    <option>Flower Garden</option>
                                    <option>Herb Garden</option>
                                    <option>Vertical Garden</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="garden-location"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Location *
                                </label>
                                <input
                                    id="garden-location"
                                    type="text"
                                    value={location}
                                    onChange={(event) => setLocation(event.target.value)}
                                    placeholder="e.g. Rooftop, Living Room"
                                    required
                                    maxLength={150}
                                    className="h-11 w-full rounded-lg border border-input bg-white px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="garden-description"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Description
                                </label>
                                <textarea
                                    id="garden-description"
                                    value={description}
                                    onChange={(event) => setDescription(event.target.value)}
                                    placeholder="Tell us something about your garden..."
                                    rows={3}
                                    maxLength={500}
                                    className="w-full resize-none rounded-lg border border-input bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={closeForm}
                                    className="rounded-xl border border-input px-5 py-3 text-sm font-medium transition hover:bg-muted"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
                                >
                                    {editingGardenId !== null ? (
                                        <Pencil size={17} />
                                    ) : (
                                        <Plus size={17} />
                                    )}
                                    {editingGardenId !== null ? "Save Changes" : "Create Garden"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {/* Delete Confirmation Dialog */}
            {gardenToDelete && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    onClick={() => setGardenToDelete(null)}
                >
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-garden-title"
                        aria-describedby="delete-garden-description"
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl bg-red-50 p-3 text-red-600">
                                <Trash2 size={22} />
                            </div>

                            <div>
                                <h2
                                    id="delete-garden-title"
                                    className="font-heading text-lg font-bold"
                                >
                                    Delete Garden?
                                </h2>

                                <p className="text-sm text-muted-foreground">
                                    This action cannot be undone.
                                </p>
                            </div>
                        </div>

                        <p
                            id="delete-garden-description"
                            className="text-sm leading-6 text-muted-foreground"
                        >
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-foreground">
                                {gardenToDelete.name}
                            </span>
                            ? This garden will be removed from your collection.
                        </p>

                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => setGardenToDelete(null)}
                                className="rounded-xl border border-input px-5 py-3 text-sm font-medium transition hover:bg-muted"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleDeleteGarden}
                                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                            >
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default GardensPage