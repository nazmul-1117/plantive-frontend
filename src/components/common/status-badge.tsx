
import { Badge } from "@/components/ui/badge"

type StatusType =
  | "healthy"
  | "needs-watering"
  | "unhealthy"
  | "growing"
  | "inactive"

const statusConfig = {
  healthy: {
    label: "Healthy",
    className:
      "border-green-200 bg-green-100 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-300",
  },
  "needs-watering": {
    label: "Needs watering",
    className:
      "border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  unhealthy: {
    label: "Unhealthy",
    className:
      "border-red-200 bg-red-100 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-300",
  },
  growing: {
    label: "Growing",
    className:
      "border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300",
  },
  inactive: {
    label: "Inactive",
    className:
      "border-gray-200 bg-gray-100 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300",
  },
} satisfies Record<
  StatusType,
  { label: string; className: string }
>

interface StatusBadgeProps {
  status: StatusType
}

function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <Badge
      variant="outline"
      className={config.className}
    >
      {config.label}
    </Badge>
  )
}

export default StatusBadge
