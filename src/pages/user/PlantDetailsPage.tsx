
import { Link, useParams } from "react-router"
import {
  ArrowLeft,
  MapPin,
  Sprout,
  Flower2,
  CalendarDays,
  FileText,
  Leaf,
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

function getPlantDetails(
  gardenId: number,
  plantId: number
): { garden: Garden; plant: GardenPlant } | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (!saved) return null

    const gardens = JSON.parse(saved) as Garden[]

    const garden = gardens.find((item) => item.id === gardenId)

    if (!garden) return null

    const plant = (garden.plantList ?? []).find(
      (item) => item.id === plantId
    )

    if (!plant) return null

    return { garden, plant }
  } catch {
    return null
  }
}

function PlantDetailsPage() {
  const { gardenId, plantId } = useParams()

  const gardenNumber = Number(gardenId)
  const plantNumber = Number(plantId)

  const result =
    Number.isSafeInteger(gardenNumber) &&
    Number.isSafeInteger(plantNumber)
      ? getPlantDetails(gardenNumber, plantNumber)
      : null

  if (!result) {
    return (
      <div className="rounded-2xl border border-dashed border-green-200 bg-white p-12 text-center">
        <Sprout className="mx-auto text-primary" size={40} />

        <h1 className="mt-4 font-heading text-xl font-bold">
          Plant Not Found
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          This plant doesn't exist or may have been deleted.
        </p>

        <Link
          to="/gardens"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft size={17} />
          Back to My Gardens
        </Link>
      </div>
    )
  }

  const { garden, plant } = result

  return (
    <div className="space-y-8">

      <Link
        to={`/gardens/${garden.id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
      >
        <ArrowLeft size={18} />
        Back to {garden.name}
      </Link>

      {/* Plant Header */}
      <section className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm">

        <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 sm:p-12">
          <div className="flex flex-col items-center text-center">

            <div className="rounded-2xl bg-white p-5 text-primary shadow-sm">
              <Flower2 size={48} />
            </div>

            <span className="mt-5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-primary">
              {plant.species}
            </span>

            <h1 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              {plant.nickname || plant.species}
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Part of {garden.name}
            </p>

          </div>
        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-3 sm:p-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-primary">
              <Sprout size={21} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Species</p>
              <p className="font-semibold">{plant.species}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-primary">
              <CalendarDays size={21} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Planting Date</p>
              <p className="font-semibold">
                {plant.plantedAt || "Not provided"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-primary">
              <MapPin size={21} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Garden</p>
              <p className="font-semibold">{garden.name}</p>
            </div>
          </div>

        </div>
      </section>

      {/* Plant Information */}
      <section className="grid gap-6 lg:grid-cols-2">

        <div className="rounded-2xl border border-green-100 bg-white p-6 sm:p-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-primary">
              <FileText size={22} />
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold">
                Plant Information
              </h2>
              <p className="text-sm text-muted-foreground">
                Your plant's personal information.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">

            <div>
              <p className="text-xs text-muted-foreground">Nickname</p>
              <p className="mt-1 font-medium">
                {plant.nickname || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">Species</p>
              <p className="mt-1 font-medium">{plant.species}</p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">Planting Date</p>
              <p className="mt-1 font-medium">
                {plant.plantedAt || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">Notes</p>
              <p className="mt-1 text-sm leading-7">
                {plant.notes || "No notes available."}
              </p>
            </div>

          </div>
        </div>

        <div className="rounded-2xl border border-green-100 bg-white p-6 sm:p-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-primary">
              <Leaf size={22} />
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold">
                Plant Care
              </h2>
              <p className="text-sm text-muted-foreground">
                Plant care information.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-dashed border-green-200 bg-green-50/50 p-6 text-center">
            <Sprout className="mx-auto text-primary" size={36} />

            <h3 className="mt-3 font-semibold">
              Care Monitoring Coming Soon
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Watering schedules, sunlight requirements, soil
              preferences and plant health monitoring will be
              added in upcoming features.
            </p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default PlantDetailsPage
