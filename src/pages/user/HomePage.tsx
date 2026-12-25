
import { Link } from "react-router"
import {
  ArrowRight,
  Droplets,
  Leaf,
  Menu,
  Sparkles,
  Sprout,
  HeartPulse,
  Bell,
  Bot,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import FeatureCard from "@/components/common/feature-card"
import { useAuth } from "@/contexts/AuthContext"

function HomePage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const features = [
    {
      icon: Sprout,
      title: "Garden Management",
      description:
        "Create and organize multiple gardens while keeping all your plants in one place.",
    },
    {
      icon: HeartPulse,
      title: "Plant Health Monitoring",
      description:
        "Monitor simulated plant health and environmental conditions to understand how your plants are doing.",
    },
    {
      icon: Bell,
      title: "Smart Care Reminders",
      description:
        "Stay on schedule with helpful reminders for watering, fertilizing, and other plant care activities.",
    },
    {
      icon: Bot,
      title: "GreenMind AI",
      description:
        "Get intelligent gardening guidance and helpful answers to your plant care questions.",
    },
  ]

  return (
    <main className="min-h-screen bg-[#f8faf5] text-foreground">
      {/* Navigation */}
      <header className="border-b border-green-100 bg-white/90">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2">
            <div className="rounded-xl bg-primary p-2 text-white">
              <Leaf size={23} />
            </div>

            <span className="font-heading text-2xl font-bold text-primary">
              Plantive
            </span>
          </Link>

          {/* Navigation links */}
          <div className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            <a href="#home" className="transition hover:text-primary">
              Home
            </a>

            <a href="#features" className="transition hover:text-primary">
              Features
            </a>

            <a href="#how-it-works" className="transition hover:text-primary">
              How It Works
            </a>

            <a href="#about" className="transition hover:text-primary">
              About
            </a>
          </div>

          {/* Authentication */}
          <div className="hidden items-center gap-3 sm:flex">
            {isLoading ? (
              <span className="text-sm text-muted-foreground">
                Loading...
              </span>
            ) : isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">
                  Welcome, {user?.first_name}
                </span>

                <Button
                  variant="ghost"
                  nativeButton={false}
                  render={<Link to="/profile" />}
                >
                  My Profile
                </Button>

                <Button
                  nativeButton={false}
                  render={<Link to="/dashboard" />}
                >
                  Dashboard
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  nativeButton={false}
                  render={<Link to="/login" />}
                >
                  Log in
                </Button>

                <Button
                  nativeButton={false}
                  render={<Link to="/register" />}
                >
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu icon (visual only for this step) */}
          <button
            type="button"
            className="rounded-lg p-2 text-primary sm:hidden"
            aria-label="Menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28"
      >
        {/* Hero content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles size={16} />
            Your personal gardening companion
          </div>

          <h1 className="max-w-xl font-heading text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Grow a greener life with{" "}
            <span className="text-primary">Plantive.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
            Take care of your plants with intelligent gardening tools.
            Manage your garden, track plant health, receive care reminders,
            and grow with confidence.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              size="lg"
              nativeButton={false}
              render={
                <Link to={isAuthenticated ? "/dashboard" : "/register"} />
              }
            >
              {isAuthenticated ? "Go to Dashboard" : "Start Growing"}
              <ArrowRight className="ml-2" size={18} />
            </Button>

            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<a href="#features" />}
            >
              Explore Features
            </Button>
          </div>

          {/* Small benefit indicators */}
          <div className="mt-12 flex flex-wrap gap-8">
            <div className="flex items-center gap-2">
              <Sprout className="text-primary" size={22} />
              <span className="text-sm font-medium text-muted-foreground">
                Smart Garden
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Droplets className="text-primary" size={22} />
              <span className="text-sm font-medium text-muted-foreground">
                Care Reminders
              </span>
            </div>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-green-100/70 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-green-100 bg-white p-3 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=85"
              alt="Beautiful green indoor plant in a decorative pot"
              className="h-[380px] w-full rounded-[1.5rem] object-cover md:h-[500px]"
            />

            {/* Floating information card */}
            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/50 bg-white/95 p-4 shadow-lg backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-primary">
                  <Sprout size={24} />
                </div>

                <div>
                  <p className="font-semibold text-foreground">
                    A healthier garden starts here
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Grow, monitor and nurture your plants.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="bg-white px-6 py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold tracking-widest text-primary">
              DISCOVER PLANTIVE
            </p>

            <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
              Everything your garden needs
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Smart tools and helpful guidance to make gardening
              simpler, healthier, and more enjoyable.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>


      {/* How Plantive Works */}
      <section id="how-it-works" className="bg-[#f8faf5] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold tracking-widest text-primary">
              SIMPLE AND SMART
            </p>

            <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
              Start your gardening journey
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Getting started with Plantive is easy. Follow three simple
              steps to build and care for your personal garden.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative rounded-2xl border border-green-100 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-green-100 font-heading text-2xl font-bold text-primary">
                01
              </div>

              <h3 className="mt-6 font-heading text-xl font-bold">
                Create Your Garden
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Set up your personal garden and give it a name.
                Organize your gardening space in one place.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative rounded-2xl border border-green-100 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-green-100 font-heading text-2xl font-bold text-primary">
                02
              </div>

              <h3 className="mt-6 font-heading text-xl font-bold">
                Add Your Plants
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Explore plant species and add your plants to your
                garden with their details.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative rounded-2xl border border-green-100 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-green-100 font-heading text-2xl font-bold text-primary">
                03
              </div>

              <h3 className="mt-6 font-heading text-xl font-bold">
                Monitor and Grow
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Monitor plant health, receive care reminders,
                and get helpful gardening recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-primary px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-semibold tracking-widest text-green-100">
            YOUR GARDENING JOURNEY STARTS HERE
          </p>

          <h2 className="mt-4 font-heading text-3xl font-extrabold md:text-5xl">
            Ready to grow something beautiful?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-green-50">
            Join Plantive and discover a smarter, simpler way to
            manage your garden and take care of your plants.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {isAuthenticated ? (
              <>
                <Button
                  size="lg"
                  variant="secondary"
                  nativeButton={false}
                  render={<Link to="/dashboard" />}
                >
                  Go to Dashboard
                  <ArrowRight className="ml-2" size={18} />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary"
                  nativeButton={false}
                  render={<Link to="/profile" />}
                >
                  My Profile
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  variant="secondary"
                  nativeButton={false}
                  render={<Link to="/register" />}
                >
                  Get Started Today
                  <ArrowRight className="ml-2" size={18} />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary"
                  nativeButton={false}
                  render={<Link to="/login" />}
                >
                  Log In
                </Button>
              </>
            )}
          </div>

        </div>
      </section>


      {/* Footer */}
      <footer id="about" className="border-t border-green-100 bg-white px-6 pt-14 pb-8">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="rounded-xl bg-primary p-2 text-white">
                <Leaf size={22} />
              </div>

              <span className="font-heading text-2xl font-bold text-primary">
                Plantive
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              Your smart gardening companion. Manage your gardens,
              monitor plant health, and grow a greener life with confidence.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold">Explore</h3>

            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-primary">Home</a></li>
              <li><a href="#features" className="hover:text-primary">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-primary">How It Works</a></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold">Account</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {isAuthenticated ? (
                <>
                  <li>
                    <Link to="/dashboard" className="hover:text-primary">
                      Dashboard
                    </Link>
                  </li>

                  <li>
                    <Link to="/profile" className="hover:text-primary">
                      My Profile
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/login" className="hover:text-primary">
                      Log In
                    </Link>
                  </li>

                  <li>
                    <Link to="/register" className="hover:text-primary">
                      Create Account
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-12 max-w-7xl border-t border-green-100 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} Plantive. All rights reserved.</p>
            <p>Made with care for a greener world. 🌱</p>
          </div>
        </div>
      </footer>


    </main>
  )
}

export default HomePage
