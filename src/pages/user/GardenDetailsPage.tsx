
import { useEffect, useState, type FormEvent } from "react"
import { Link, useParams } from "react-router"
import {
    ArrowLeft,
    MapPin,
    Sprout,
    Flower2,
    Sun,
    Plus,
    Trash2,
    X,
    Pencil,
} from "lucide-react"

interface GardenPlant {
    id: number
    species: string
    nickname: string
    plantedAt: string
    notes: string
}

interface Garden {
    id: number
    name: string
    type: string
    location: string
    plants: number
    description: string
    image: string
    plantList?: GardenPlant[]
}

const STORAGE_KEY = "plantive-gardens-demo"

const plantOptions = [
    "Tomato",
    "Basil",
    "Mint",
    "Aloe Vera",
    "Rose",
    "Snake Plant",
    "Sunflower",
    "Chili",
]

function getGardenById(id: number): Garden | null {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)

        if (!saved) return null

        const gardens = JSON.parse(saved) as Garden[]

        if (!Array.isArray(gardens)) return null

        return gardens.find((garden) => garden.id === id) ?? null
    } catch {
        return null
    }
}

function saveGarden(updatedGarden: Garden) {
    const saved = localStorage.getItem(STORAGE_KEY)
    const gardens = saved ? (JSON.parse(saved) as Garden[]) : []

    const updatedGardens = gardens.map((garden) =>
        garden.id === updatedGarden.id ? updatedGarden : garden
    )

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedGardens))
}

function GardenDetailsPage() {
    const { gardenId } = useParams()
    const id = Number(gardenId)

    const [garden, setGarden] = useState<Garden | null>(null)
    const [isFormOpen, setIsFormOpen] = useState(false)

    const [editingPlantId, setEditingPlantId] = useState<number | null>(null)
    // const [expandedPlantId, setExpandedPlantId] = useState<number | null>(null)

    const [species, setSpecies] = useState("")
    const [nickname, setNickname] = useState("")
    const [plantedAt, setPlantedAt] = useState("")
    const [notes, setNotes] = useState("")

    useEffect(() => {
        if (Number.isSafeInteger(id) && id > 0) {
            const foundGarden = getGardenById(id)

            if (foundGarden) {
                setGarden({
                    ...foundGarden,
                    plantList: foundGarden.plantList ?? [],
                })
            }
        }
    }, [id])

    function resetForm() {
        setSpecies("")
        setNickname("")
        setPlantedAt("")
        setNotes("")
        setEditingPlantId(null)
        setIsFormOpen(false)
    }

    function handleEditPlant(plant: GardenPlant) {
        setEditingPlantId(plant.id)
        setSpecies(plant.species)
        setNickname(plant.nickname)
        setPlantedAt(plant.plantedAt)
        setNotes(plant.notes)
        setIsFormOpen(true)
    }
    function handleAddPlant(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!garden || !species) return

        const updatedPlant: GardenPlant = {
            id: editingPlantId ?? Date.now(),
            species,
            nickname: nickname.trim(),
            plantedAt,
            notes: notes.trim(),
        }

        const currentPlants = garden.plantList ?? []

        const updatedPlantList = editingPlantId
            ? currentPlants.map((plant) =>
                plant.id === editingPlantId ? updatedPlant : plant
            )
            : [...currentPlants, updatedPlant]

        const updatedGarden: Garden = {
            ...garden,
            plantList: updatedPlantList,
            plants: updatedPlantList.length,
        }

        saveGarden(updatedGarden)
        setGarden(updatedGarden)
        resetForm()
    }

    function handleDeletePlant(plantId: number) {
        if (!garden) return

        const updatedPlantList = (garden.plantList ?? []).filter(
            (plant) => plant.id !== plantId
        )

        const updatedGarden: Garden = {
            ...garden,
            plantList: updatedPlantList,
            plants: updatedPlantList.length,
        }

        saveGarden(updatedGarden)
        setGarden(updatedGarden)
    }

    if (!garden) {
        return (
            <div className="rounded-2xl border border-dashed border-green-200 bg-white p-12 text-center">
                <Sprout className="mx-auto text-primary" size={40} />
                <h1 className="mt-4 font-heading text-xl font-bold">
                    Garden Not Found
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    This garden doesn't exist or may have been deleted.
                </p>
                <Link
                    to="/gardens"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
                >
                    <ArrowLeft size={17} /> Back to My Gardens
                </Link>
            </div>
        )
    }

    const plantList = garden.plantList ?? []

    return (
        <div className="space-y-8">
            <Link
                to="/gardens"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
            >
                <ArrowLeft size={18} /> Back to My Gardens
            </Link>

            <section className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm">
                <div className="relative h-64 sm:h-80">
                    <img
                        src={garden.image}
                        alt={garden.name}
                        className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-primary">
                        {garden.type}
                    </span>
                </div>

                <div className="p-6 sm:p-8">
                    <h1 className="font-heading text-2xl font-bold sm:text-3xl">
                        {garden.name}
                    </h1>

                    <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin size={17} /> {garden.location}
                    </div>

                    <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground">
                        {garden.description}
                    </p>
                </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-green-100 bg-white p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-primary">
                            <Flower2 size={22} />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Total Plants</p>
                            <p className="text-2xl font-bold">{plantList.length}</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-green-100 bg-white p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-primary">
                            <Sprout size={22} />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Garden Type</p>
                            <p className="text-lg font-bold">{garden.type}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="rounded-2xl border border-green-100 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-primary">
                            <Sun size={22} />
                        </div>
                        <div>
                            <h2 className="font-heading text-xl font-bold">
                                Plant Collection
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Manage the plants in this garden.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
                    >
                        <Plus size={17} /> Add Plant
                    </button>
                </div>

                {isFormOpen && (
                    <form
                        onSubmit={handleAddPlant}
                        className="mt-6 space-y-4 rounded-xl border border-green-100 bg-green-50/40 p-5"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold">
                                {editingPlantId ? "Edit Plant" : "Add a New Plant"}
                            </h3>
                            <button type="button" onClick={resetForm}>
                                <X size={19} />
                            </button>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Plant Species *
                            </label>
                            <select
                                required
                                value={species}
                                onChange={(event) => setSpecies(event.target.value)}
                                className="w-full rounded-xl border border-green-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                            >
                                <option value="">Select a plant</option>
                                {plantOptions.map((plant) => (
                                    <option key={plant} value={plant}>
                                        {plant}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Nickname
                            </label>
                            <input
                                value={nickname}
                                onChange={(event) => setNickname(event.target.value)}
                                placeholder="e.g. My Little Tomato"
                                className="w-full rounded-xl border border-green-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Planting Date
                            </label>
                            <input
                                type="date"
                                value={plantedAt}
                                onChange={(event) => setPlantedAt(event.target.value)}
                                className="w-full rounded-xl border border-green-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Notes
                            </label>
                            <textarea
                                value={notes}
                                onChange={(event) => setNotes(event.target.value)}
                                rows={3}
                                placeholder="Add some information about this plant..."
                                className="w-full rounded-xl border border-green-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                            />
                        </div>

                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={resetForm}
                                className="rounded-xl border border-green-200 px-4 py-2 text-sm font-medium"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-white"
                            >
                                {editingPlantId ? "Update Plant" : "Save Plant"}
                            </button>
                        </div>
                    </form>
                )}

                {plantList.length === 0 ? (
                    <div className="mt-6 rounded-xl border border-dashed border-green-200 bg-green-50/50 p-10 text-center">
                        <Sprout className="mx-auto text-primary" size={36} />
                        <h3 className="mt-3 font-semibold">No plants added yet</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Start building your collection by adding your first plant.
                        </p>
                    </div>
                ) : (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {plantList.map((plant) => (
                            <div
                                key={plant.id}
                                className="rounded-xl border border-green-100 p-5"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="rounded-xl bg-green-50 p-3 text-primary">
                                        <Flower2 size={22} />
                                    </div>

                                    <button
                                        onClick={() => handleDeletePlant(plant.id)}
                                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-red-50 hover:text-red-600"
                                        aria-label={`Delete ${plant.species}`}
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>

                                <h3 className="mt-4 font-heading text-lg font-bold">
                                    {plant.nickname || plant.species}
                                </h3>

                                <p className="text-sm text-primary">{plant.species}</p>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    <button
                                        onClick={() => handleEditPlant(plant)}
                                        className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-xs font-medium text-primary hover:bg-green-50"
                                    >
                                        <Pencil size={14} /> Edit
                                    </button>

                                    <Link
                                        to={`/gardens/${garden.id}/plants/${plant.id}`}
                                        className="inline-flex items-center rounded-lg bg-green-50 px-3 py-2 text-xs font-medium text-primary transition hover:bg-green-100"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}

export default GardenDetailsPage
