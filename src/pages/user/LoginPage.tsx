
import { useState } from "react"
import { Link } from "react-router"
import {
  ArrowRight,
  Eye,
  EyeOff,
  Leaf,
  Sprout,
} from "lucide-react"

import { Button } from "@/components/ui/button"

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice("Login UI is ready. Backend authentication will be connected later.")
  }

  return (
    <main className="grid min-h-screen bg-[#f8faf5] lg:grid-cols-2">

      {/* Left: Login form */}
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          {/* Brand */}
          <Link to="/" className="mb-12 inline-flex items-center gap-2">
            <div className="rounded-xl bg-primary p-2 text-white">
              <Leaf size={23} />
            </div>

            <span className="font-heading text-2xl font-bold text-primary">
              Plantive
            </span>
          </Link>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="font-heading text-3xl font-extrabold">
              Welcome back!
            </h1>

            <p className="mt-3 text-muted-foreground">
              Sign in to continue your gardening journey.
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="h-12 w-full rounded-lg border border-input bg-white px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium"
                >
                  Password
                </label>

                <span
                  className="text-xs text-muted-foreground"
                  title="Password recovery will be implemented later."
                >
                  Forgot password?
                </span>
              </div>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="h-12 w-full rounded-lg border border-input bg-white px-4 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                className="size-4 accent-primary"
              />

              <label
                htmlFor="remember"
                className="text-sm text-muted-foreground"
              >
                Remember me
              </label>
            </div>

            {/* Submit */}
            <Button type="submit" size="lg" className="w-full">
              Sign In
              <ArrowRight className="ml-2" size={18} />
            </Button>

            {/* Frontend-only feedback */}
            {notice && (
              <p
                role="status"
                className="rounded-lg bg-green-50 p-3 text-sm text-primary"
              >
                {notice}
              </p>
            )}
          </form>

          {/* Registration link */}
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-primary hover:underline"
            >
              Create an account
            </Link>
          </p>

          <p className="mt-12 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Plantive. All rights reserved.
          </p>
        </div>
      </section>

      {/* Right: Branding panel */}
      <section className="relative hidden overflow-hidden bg-primary lg:flex lg:items-center lg:justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=85"
            alt="Lush green plants in a garden"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-green-950/80 to-green-800/70" />
        </div>

        <div className="relative z-10 max-w-lg px-10 text-center text-white">
          <div className="mx-auto mb-8 flex size-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur">
            <Sprout size={42} />
          </div>

          <h2 className="font-heading text-4xl font-extrabold leading-tight">
            Every plant deserves a little care.
          </h2>

          <p className="mt-6 text-lg leading-8 text-green-50">
            Manage your garden, understand your plants, and
            enjoy a smarter gardening experience with Plantive.
          </p>

          <p className="mt-12 text-sm text-green-100">
            Grow better. Live greener. 🌱
          </p>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
