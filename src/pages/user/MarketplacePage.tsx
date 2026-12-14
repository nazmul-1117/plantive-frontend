
import { useEffect, useMemo, useState } from "react"
import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  X,
//   Leaf,
  Sprout,
//   Flower2,
  Package,
  Trash2,
  ShoppingBag,
//   ArrowLeft,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

type ProductCategory =
  | "Plants"
  | "Seeds"
  | "Fertilizers"
  | "Tools"

interface Product {
  id: number
  name: string
  category: ProductCategory
  price: number
  description: string
  image: string
}

interface CartItem {
  productId: number
  quantity: number
}

const CART_STORAGE_KEY = "plantive-marketplace-cart"

const products: Product[] = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Plants",
    price: 850,
    description: "A beautiful tropical indoor plant with unique leaves.",
    image:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700",
  },
  {
    id: 2,
    name: "Snake Plant",
    category: "Plants",
    price: 450,
    description: "A low-maintenance plant suitable for indoor spaces.",
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700",
  },
  {
    id: 3,
    name: "Rose Seeds",
    category: "Seeds",
    price: 120,
    description: "Quality rose seeds for your home garden.",
    image:
      "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=700",
  },
  {
    id: 4,
    name: "Sunflower Seeds",
    category: "Seeds",
    price: 90,
    description: "Grow beautiful sunflowers in your garden.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700",
  },
  {
    id: 5,
    name: "Organic Compost",
    category: "Fertilizers",
    price: 280,
    description: "Organic compost to improve soil quality.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700",
  },
  {
    id: 6,
    name: "Liquid Plant Food",
    category: "Fertilizers",
    price: 350,
    description: "Liquid plant nutrition for regular plant care.",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=700",
  },
  {
    id: 7,
    name: "Gardening Hand Trowel",
    category: "Tools",
    price: 220,
    description: "A handy tool for planting and transferring soil.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700",
  },
  {
    id: 8,
    name: "Watering Can",
    category: "Tools",
    price: 390,
    description: "A practical watering can for everyday gardening.",
    image:
      "https://images.unsplash.com/photo-1599685315640-7ec7c1f3b8a5?w=700",
  },
]

const categories = [
  "All",
  "Plants",
  "Seeds",
  "Fertilizers",
  "Tools",
]

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY)

    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // Use an empty cart if saved data cannot be read.
  }

  return []
}

function MarketplacePage() {
  const [cart, setCart] = useState<CartItem[]>(loadCart)
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null)

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  const cartItems = cart
    .map((item) => {
      const product = products.find(
        (product) => product.id === item.productId,
      )

      return product ? { ...product, quantity: item.quantity } : null
    })
    .filter((item) => item !== null)

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  function addToCart(productId: number) {
    setCart((current) => {
      const existing = current.find(
        (item) => item.productId === productId,
      )

      if (existing) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...current, { productId, quantity: 1 }]
    })
  }

  function updateQuantity(productId: number, change: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  function removeFromCart(productId: number) {
    setCart((current) =>
      current.filter((item) => item.productId !== productId),
    )
  }

  function formatPrice(price: number) {
    return `৳${price.toLocaleString("en-BD")}`
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-primary">
            <Sprout size={20} />
            <span className="text-sm font-semibold">
              Grow Something Beautiful
            </span>
          </div>

          <h1 className="mt-2 font-heading text-3xl font-bold">
            Plantive Marketplace
          </h1>

          <p className="mt-2 text-muted-foreground">
            Discover plants and gardening essentials for your garden.
          </p>
        </div>

        <Button
          onClick={() => setIsCartOpen(true)}
          className="relative"
        >
          <ShoppingCart size={18} />
          Shopping Cart
          <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-xs">
            {cartCount}
          </span>
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search plants, seeds, fertilizers, and tools..."
          className="w-full rounded-xl border bg-background py-3 pl-11 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeCategory === category
                ? "bg-primary text-white"
                : "border bg-background text-muted-foreground hover:bg-secondary"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold">
            Explore Products
          </h2>
          <span className="text-sm text-muted-foreground">
            {filteredProducts.length} products
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <Card>
            <CardContent className="p-10 text-center">
              <Package
                size={36}
                className="mx-auto text-muted-foreground"
              />
              <h3 className="mt-3 font-semibold">
                No products found
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Try another search or category.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-52 overflow-hidden bg-secondary">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary">
                    {product.category}
                  </span>
                </div>

                <CardContent className="space-y-3 p-5">
                  <div>
                    <h3 className="font-heading text-lg font-bold">
                      {product.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted-foreground">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xl font-bold text-primary">
                      {formatPrice(product.price)}
                    </span>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedProduct(product)}
                    >
                      View Details
                    </Button>
                  </div>

                  <Button
                    className="w-full"
                    onClick={() => addToCart(product.id)}
                  >
                    <ShoppingCart size={17} />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-background shadow-xl">
            <div className="relative h-64">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-full w-full object-cover"
              />
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-3 top-3"
                onClick={() => setSelectedProduct(null)}
              >
                <X size={19} />
              </Button>
            </div>

            <div className="space-y-4 p-6">
              <span className="text-sm font-semibold text-primary">
                {selectedProduct.category}
              </span>

              <h2 className="font-heading text-2xl font-bold">
                {selectedProduct.name}
              </h2>

              <p className="text-sm leading-7 text-muted-foreground">
                {selectedProduct.description}
              </p>

              <p className="text-2xl font-bold text-primary">
                {formatPrice(selectedProduct.price)}
              </p>

              <Button
                className="w-full"
                onClick={() => {
                  addToCart(selectedProduct.id)
                  setSelectedProduct(null)
                }}
              >
                <ShoppingCart size={18} />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
          <div className="flex h-full w-full max-w-md flex-col bg-background shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="font-heading text-xl font-bold">
                  Shopping Cart
                </h2>
                <p className="text-sm text-muted-foreground">
                  {cartCount} items
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsCartOpen(false)}
              >
                <X size={20} />
              </Button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {cartItems.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingBag
                    size={40}
                    className="mx-auto text-muted-foreground"
                  />
                  <h3 className="mt-4 font-semibold">
                    Your cart is empty
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Add some gardening products to get started.
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 border-b pb-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-lg object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-primary">
                        {formatPrice(item.price)}
                      </p>

                      <div className="mt-3 flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="size-7"
                          onClick={() =>
                            updateQuantity(item.id, -1)
                          }
                        >
                          <Minus size={14} />
                        </Button>

                        <span className="min-w-5 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>

                        <Button
                          variant="outline"
                          size="icon"
                          className="size-7"
                          onClick={() =>
                            updateQuantity(item.id, 1)
                          }
                        >
                          <Plus size={14} />
                        </Button>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-auto text-muted-foreground hover:text-destructive"
                          title="Remove item"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="space-y-4 border-t p-5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Subtotal</span>
                  <span className="text-xl font-bold text-primary">
                    {formatPrice(cartTotal)}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground">
                  Demo cart only. Checkout and payments are not
                  connected yet.
                </p>

                <Button
                  className="w-full"
                  onClick={() => setIsCartOpen(false)}
                >
                  Continue Shopping
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default MarketplacePage
