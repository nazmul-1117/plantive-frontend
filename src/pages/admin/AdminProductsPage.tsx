
import { useMemo, useState } from "react"
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Package,
  ShoppingBag,
  DollarSign,
  AlertTriangle,
  X,
} from "lucide-react"

interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  status: "Available" | "Out of Stock"
  description: string
}

const STORAGE_KEY = "plantive-admin-products-demo"

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Organic Potting Soil",
    category: "Soil",
    price: 450,
    stock: 35,
    status: "Available",
    description: "Nutrient-rich soil for indoor and outdoor plants.",
  },
  {
    id: 2,
    name: "Premium Garden Shovel",
    category: "Tools",
    price: 650,
    stock: 18,
    status: "Available",
    description: "Durable hand shovel for everyday gardening.",
  },
  {
    id: 3,
    name: "Organic Tomato Seeds",
    category: "Seeds",
    price: 120,
    stock: 0,
    status: "Out of Stock",
    description: "High-quality tomato seeds for home gardens.",
  },
  {
    id: 4,
    name: "Liquid Plant Fertilizer",
    category: "Fertilizer",
    price: 380,
    stock: 24,
    status: "Available",
    description: "Liquid fertilizer for healthy plant growth.",
  },
  {
    id: 5,
    name: "Ceramic Plant Pot",
    category: "Pots",
    price: 550,
    stock: 12,
    status: "Available",
    description: "Decorative ceramic pot for indoor plants.",
  },
  {
    id: 6,
    name: "Garden Watering Can",
    category: "Tools",
    price: 320,
    stock: 0,
    status: "Out of Stock",
    description: "Lightweight watering can for home gardening.",
  },
]

const categories = ["All", "Soil", "Tools", "Seeds", "Fertilizer", "Pots"]

function loadProducts(): Product[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed: unknown = JSON.parse(saved)

      if (Array.isArray(parsed)) {
        return parsed as Product[]
      }
    }
  } catch {
    // Use initial demo data if saved data cannot be read.
  }

  return initialProducts
}

const emptyForm = {
  name: "",
  category: "Soil",
  price: "",
  stock: "",
  description: "",
}

function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(loadProducts)
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState(emptyForm)

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        categoryFilter === "All" || product.category === categoryFilter

      const matchesStatus =
        statusFilter === "All" || product.status === statusFilter

      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [products, search, categoryFilter, statusFilter])

  const totalValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0,
  )

  const availableCount = products.filter(
    (product) => product.status === "Available",
  ).length

  const outOfStockCount = products.filter(
    (product) => product.status === "Out of Stock",
  ).length

  function saveProducts(updatedProducts: Product[]) {
    setProducts(updatedProducts)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts))
  }

  function openAddModal() {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  function openEditModal(product: Product) {
    setEditingId(product.id)
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description,
    })
    setModalOpen(true)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const price = Number(form.price)
    const stock = Number(form.stock)

    if (
      !form.name.trim() ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      return
    }

    const product: Product = {
      id: editingId ?? Date.now(),
      name: form.name.trim(),
      category: form.category,
      price,
      stock,
      status: stock > 0 ? "Available" : "Out of Stock",
      description: form.description.trim(),
    }

    if (editingId !== null) {
      saveProducts(
        products.map((item) =>
          item.id === editingId ? product : item,
        ),
      )
    } else {
      saveProducts([product, ...products])
    }

    setModalOpen(false)
    setForm(emptyForm)
    setEditingId(null)
  }

  function deleteProduct(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    )

    if (!confirmed) return

    saveProducts(products.filter((product) => product.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold font-heading">Product Management</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage marketplace products, pricing, and stock.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        Demo mode: Product information is stored in this browser only.
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Products",
            value: products.length,
            icon: Package,
          },
          {
            label: "Available Products",
            value: availableCount,
            icon: ShoppingBag,
          },
          {
            label: "Out of Stock",
            value: outOfStockCount,
            icon: AlertTriangle,
          },
          {
            label: "Inventory Value",
            value: `৳${totalValue.toLocaleString("en-BD")}`,
            icon: DollarSign,
          },
        ].map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="rounded-xl border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <div className="rounded-lg bg-secondary p-2 text-primary">
                  <Icon size={19} />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold">{stat.value}</p>
            </div>
          )
        })}
      </div>

      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            className="rounded-lg border bg-background px-3 py-2.5 text-sm"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border bg-background px-3 py-2.5 text-sm"
          >
            <option value="All">All Stock Status</option>
            <option value="Available">Available</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="border-b p-5">
          <h2 className="font-semibold">Marketplace Products</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {filteredProducts.length} product(s) found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Price</th>
                <th className="px-5 py-3 font-medium">Stock</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-muted/30">
                  <td className="px-5 py-4">
                    <p className="font-medium">{product.name}</p>
                    <p className="mt-1 max-w-xs truncate text-xs text-muted-foreground">
                      {product.description}
                    </p>
                  </td>
                  <td className="px-5 py-4">{product.category}</td>
                  <td className="px-5 py-4 font-medium">
                    ৳{product.price.toLocaleString("en-BD")}
                  </td>
                  <td className="px-5 py-4">{product.stock}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        product.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEditModal(product)}
                        title="Edit product"
                        className="rounded-lg border p-2 hover:bg-muted"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => deleteProduct(product.id)}
                        title="Delete product"
                        className="rounded-lg border p-2 text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-muted-foreground"
                  >
                    No products found. Try changing your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {editingId !== null ? "Edit Product" : "Add New Product"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Enter the product information below.
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 hover:bg-muted"
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Product Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="e.g. Organic Potting Soil"
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm({ ...form, category: event.target.value })
                  }
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm"
                >
                  {categories.filter((item) => item !== "All").map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Price (BDT)
                  </label>
                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.price}
                    onChange={(event) =>
                      setForm({ ...form, price: event.target.value })
                    }
                    placeholder="450"
                    className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Stock Quantity
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={(event) =>
                      setForm({ ...form, stock: event.target.value })
                    }
                    placeholder="20"
                    className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm"
                  />
                </div>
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
                  placeholder="Describe this product..."
                  className="w-full resize-none rounded-lg border bg-background px-3 py-2.5 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                >
                  {editingId !== null ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminProductsPage
