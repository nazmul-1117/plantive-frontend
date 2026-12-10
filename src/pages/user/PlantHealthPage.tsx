
import { useState } from "react"

import {
    Activity,
    Droplets,
    Sun,
    Thermometer,
    Wind,
    Leaf,
    AlertTriangle,
    CheckCircle2,
    Clock,
} from "lucide-react"

import StatusBadge from "@/components/common/status-badge"
import StatCard from "@/components/common/stat-card"

interface PlantHealth {
    id: number
    name: string
    species: string
    garden: string
    health: "healthy" | "needs-watering" | "unhealthy"
    temperature: number
    humidity: number
    sunlight: string
    lastChecked: string
}

const plants: PlantHealth[] = [
    {
        id: 1,
        name: "My Basil",
        species: "Basil",
        garden: "Balcony Herb Box",
        health: "healthy",
        temperature: 26,
        humidity: 65,
        sunlight: "Good",
        lastChecked: "10 minutes ago",
    },
    {
        id: 2,
        name: "Tomato Plant",
        species: "Tomato",
        garden: "Rooftop Garden",
        health: "needs-watering",
        temperature: 30,
        humidity: 35,
        sunlight: "High",
        lastChecked: "25 minutes ago",
    },
    {
        id: 3,
        name: "Indoor Aloe",
        species: "Aloe Vera",
        garden: "Indoor Garden",
        health: "healthy",
        temperature: 24,
        humidity: 50,
        sunlight: "Good",
        lastChecked: "1 hour ago",
    },
    {
        id: 4,
        name: "Rose Plant",
        species: "Rose",
        garden: "Front Garden",
        health: "unhealthy",
        temperature: 32,
        humidity: 30,
        sunlight: "Low",
        lastChecked: "2 hours ago",
    },
]

interface CareRecommendation {
    id: number
    plantName: string
    priority: "High" | "Medium" | "Low"
    title: string
    description: string
    action: string
}

const careRecommendations: CareRecommendation[] = [
    {
        id: 1,
        plantName: "Tomato Plant",
        priority: "High",
        title: "Water your tomato plant",
        description:
            "The simulated humidity reading is low. Check the soil and water if the top layer feels dry.",
        action: "Check soil moisture",
    },
    {
        id: 2,
        plantName: "Rose Plant",
        priority: "High",
        title: "Inspect your rose plant",
        description:
            "The simulated readings indicate possible stress. Inspect the leaves, soil moisture, and growing conditions.",
        action: "Inspect plant",
    },
    {
        id: 3,
        plantName: "My Basil",
        priority: "Low",
        title: "Continue regular care",
        description:
            "Your basil is currently marked healthy. Maintain consistent watering and suitable sunlight.",
        action: "Continue routine care",
    },
    {
        id: 4,
        plantName: "Indoor Aloe",
        priority: "Low",
        title: "Avoid overwatering",
        description:
            "Aloe prefers well-drained soil. Allow the soil to dry before watering again.",
        action: "Check soil dryness",
    },
]

function PlantHealthPage() {
    const [activeFilter, setActiveFilter] = useState("all")

    // Calculate plant health statistics
    const healthyCount = plants.filter(
        (plant) => plant.health === "healthy"
    ).length

    const wateringCount = plants.filter(
        (plant) => plant.health === "needs-watering"
    ).length

    const unhealthyCount = plants.filter(
        (plant) => plant.health === "unhealthy"
    ).length

    // Filter plants based on selected category
    const filteredPlants = plants.filter((plant) => {
        if (activeFilter === "all") return true
        if (activeFilter === "healthy") return plant.health === "healthy"
        if (activeFilter === "watering") return plant.health === "needs-watering"
        if (activeFilter === "critical") return plant.health === "unhealthy"

        return true
    })

    return (
        <div className="space-y-8">

            {/* Page heading */}
            <div>
                <div className="flex items-center gap-2 text-sm text-primary">
                    <Activity size={17} />
                    Plant Monitoring
                </div>

                <h1 className="mt-2 font-heading text-3xl font-bold">
                    Plant Health Overview
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    Monitor your plants and keep track of their growing conditions.
                </p>
            </div>

            {/* Summary cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Plants"
                    value={plants.length}
                    description="Plants being monitored"
                    icon={Leaf}
                />

                <StatCard
                    title="Healthy Plants"
                    value={healthyCount}
                    description="Looking good"
                    icon={CheckCircle2}
                />

                <StatCard
                    title="Need Watering"
                    value={wateringCount}
                    description="Require attention"
                    icon={Droplets}
                />

                <StatCard
                    title="Critical Plants"
                    value={unhealthyCount}
                    description="Need immediate care"
                    icon={AlertTriangle}
                />
            </div>

            {/* Environmental conditions */}
            <section>
                <div className="mb-5">
                    <h2 className="font-heading text-xl font-bold">
                        Environmental Conditions
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Example environmental readings (simulated data).
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

                    {/* Temperature */}
                    <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Temperature
                            </p>
                            <Thermometer className="text-orange-500" size={22} />
                        </div>

                        <p className="mt-4 text-3xl font-bold">28°C</p>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Ambient temperature
                        </p>
                    </div>

                    {/* Humidity */}
                    <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Humidity
                            </p>
                            <Droplets className="text-blue-500" size={22} />
                        </div>

                        <p className="mt-4 text-3xl font-bold">58%</p>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Relative humidity
                        </p>
                    </div>

                    {/* Sunlight */}
                    <div className="rounded-2xl border border-yellow-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Sunlight
                            </p>
                            <Sun className="text-yellow-500" size={22} />
                        </div>

                        <p className="mt-4 text-3xl font-bold">Good</p>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Light availability
                        </p>
                    </div>

                    {/* Air quality */}
                    <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Air Quality
                            </p>
                            <Wind className="text-green-600" size={22} />
                        </div>

                        <p className="mt-4 text-3xl font-bold">Normal</p>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Example reading
                        </p>
                    </div>

                </div>
            </section>

            {/* Individual plant health */}
            <section>
                <div className="mb-5">
                    <h2 className="font-heading text-xl font-bold">
                        Individual Plant Health
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Current condition of your monitored plants.
                    </p>
                </div>

                {/* Plant filters */}
                <div className="mb-5 flex flex-wrap gap-2">
                    {[
                        { label: "All Plants", value: "all" },
                        { label: "Healthy", value: "healthy" },
                        { label: "Needs Watering", value: "watering" },
                        { label: "Critical", value: "critical" },
                    ].map((filter) => (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() => setActiveFilter(filter.value)}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeFilter === filter.value
                                    ? "bg-primary text-white shadow-sm"
                                    : "border border-green-100 bg-white text-muted-foreground hover:bg-green-50 hover:text-primary"
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Plant cards grid */}
                <div className="grid gap-5 lg:grid-cols-2">

                    {/* Empty state */}
                    {filteredPlants.length === 0 && (
                        <div className="col-span-full rounded-2xl border border-dashed border-green-200 bg-white p-10 text-center">
                            <Leaf
                                className="mx-auto text-primary"
                                size={32}
                            />

                            <p className="mt-3 font-semibold">
                                No plants found
                            </p>

                            <p className="mt-1 text-sm text-muted-foreground">
                                There are no plants in this category.
                            </p>
                        </div>
                    )}

                    {/* Plant cards */}
                    {filteredPlants.map((plant) => (
                        <div
                            key={plant.id}
                            className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition hover:shadow-md"
                        >
                            {/* Plant information */}
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-green-50 p-3 text-primary">
                                        <Leaf size={24} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold">
                                            {plant.name}
                                        </h3>

                                        <p className="text-xs text-muted-foreground">
                                            {plant.species} · {plant.garden}
                                        </p>
                                    </div>
                                </div>

                                <StatusBadge status={plant.health} />
                            </div>

                            {/* Environmental readings */}
                            <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-green-50/70 p-4">

                                <div>
                                    <Thermometer
                                        size={17}
                                        className="text-orange-500"
                                    />

                                    <p className="mt-2 text-sm font-semibold">
                                        {plant.temperature}°C
                                    </p>

                                    <p className="text-xs text-muted-foreground">
                                        Temperature
                                    </p>
                                </div>

                                <div>
                                    <Droplets
                                        size={17}
                                        className="text-blue-500"
                                    />

                                    <p className="mt-2 text-sm font-semibold">
                                        {plant.humidity}%
                                    </p>

                                    <p className="text-xs text-muted-foreground">
                                        Humidity
                                    </p>
                                </div>

                                <div>
                                    <Sun
                                        size={17}
                                        className="text-yellow-500"
                                    />

                                    <p className="mt-2 text-sm font-semibold">
                                        {plant.sunlight}
                                    </p>

                                    <p className="text-xs text-muted-foreground">
                                        Sunlight
                                    </p>
                                </div>

                            </div>

                            {/* Last checked */}
                            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock size={14} />
                                Last checked: {plant.lastChecked}
                            </div>
                        </div>
                    ))}

                </div>
            </section>

            {/* Care Recommendations */}
            <section>
                <div className="mb-5">
                    <div className="flex items-center gap-2 text-primary">
                        <Leaf size={20} />
                        <h2 className="font-heading text-xl font-bold">
                            Care Recommendations
                        </h2>
                    </div>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Suggested actions to help keep your plants healthy.
                    </p>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                    {careRecommendations.map((recommendation) => (
                        <div
                            key={recommendation.id}
                            className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-xs font-medium text-muted-foreground">
                                        {recommendation.plantName}
                                    </p>

                                    <h3 className="mt-1 font-semibold">
                                        {recommendation.title}
                                    </h3>
                                </div>

                                <span
                                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${recommendation.priority === "High"
                                            ? "bg-red-50 text-red-600"
                                            : recommendation.priority === "Medium"
                                                ? "bg-yellow-50 text-yellow-700"
                                                : "bg-green-50 text-green-700"
                                        }`}
                                >
                                    {recommendation.priority} Priority
                                </span>
                            </div>

                            <p className="mt-3 text-sm leading-6 text-muted-foreground">
                                {recommendation.description}
                            </p>

                            <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm font-medium text-primary">
                                <CheckCircle2 size={17} />
                                {recommendation.action}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    )
}

export default PlantHealthPage
