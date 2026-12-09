
import { useState, type FormEvent } from "react"
import { Link } from "react-router"
import {
  ArrowRight,
  Eye,
  EyeOff,
  Leaf,
  Sprout,
  User,
  Mail,
} from "lucide-react"

import { Button } from "@/components/ui/button"

function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setError("")
    setNotice("")

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.")
      return
    }

    setNotice(
      "Registration UI is ready. Backend registration will be connected later."
    )
  }

  return (
    <main className="grid min-h-screen bg-[#f8faf5] lg:grid-cols-2">

      {/* Left: Registration form */}
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          {/* Brand */}
          <Link to="/" className="mb-10 inline-flex items-center gap-2">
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
              Create your account
            </h1>

            <p className="mt-3 text-muted-foreground">
              Start your gardening journey with Plantive.
            </p>
          </div>

          {/* Registration form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium"
              >
                Full name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="h-12 w-full rounded-lg border border-input bg-white pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium"
              >
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="h-12 w-full rounded-lg border border-input bg-white pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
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

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium"
              >
                Confirm password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  required
                  className="h-12 w-full rounded-lg border border-input bg-white px-4 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="mt-1 size-4 accent-primary"
              />

              <label
                htmlFor="terms"
                className="text-sm leading-6 text-muted-foreground"
              >
                I agree to the Plantive terms and conditions.
              </label>
            </div>

            {/* Error message */}
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            {/* Success/info message */}
            {notice && (
              <p
                role="status"
                className="rounded-lg bg-green-50 p-3 text-sm text-primary"
              >
                {notice}
              </p>
            )}

            {/* Submit */}
            <Button type="submit" size="lg" className="w-full">
              Create Account
              <ArrowRight className="ml-2" size={18} />
            </Button>
          </form>

          {/* Login link */}
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-primary hover:underline"
            >
              Sign in
            </Link>
          </p>

          <p className="mt-10 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Plantive. All rights reserved.
          </p>
        </div>
      </section>

      {/* Right: Branding panel */}
      <section className="relative hidden overflow-hidden bg-primary lg:flex lg:items-center lg:justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=85"
            alt="Beautiful green garden"
            className="h-full w-full object-cover opacity-30"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-green-950/80 to-green-800/70" />
        </div>

        <div className="relative z-10 max-w-lg px-10 text-center text-white">
          <div className="mx-auto mb-8 flex size-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur">
            <Sprout size={42} />
          </div>

          <h2 className="font-heading text-4xl font-extrabold leading-tight">
            Let's grow something amazing together.
          </h2>

          <p className="mt-6 text-lg leading-8 text-green-50">
            Create your Plantive account and discover a
            smarter way to nurture your plants and manage
            your garden.
          </p>

          <p className="mt-12 text-sm text-green-100">
            Grow better. Live greener. 🌱
          </p>
        </div>
      </section>
    </main>
  )
}

export default RegisterPage
