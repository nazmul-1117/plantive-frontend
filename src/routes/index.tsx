import { Link, Navigate, Route, Routes } from "react-router"

import HomePage from "@/pages/user/HomePage"
import LoginPage from "@/pages/user/LoginPage"
import RegisterPage from "@/pages/user/RegisterPage"
import UserLayout from "@/layouts/UserLayout"
import DashboardPage from "@/pages/user/DashboardPage"
import GardensPage from "@/pages/user/GardensPage"
import GardenDetailsPage from "@/pages/user/GardenDetailsPage"
import PlantDetailsPage from "@/pages/user/PlantDetailsPage"
import PlantHealthPage from "@/pages/user/PlantHealthPage"
import RemindersPage from "@/pages/user/RemindersPage"
import GreenMindPage from "@/pages/user/GreenMindPage"
import CommunityPage from "@/pages/user/CommunityPage"
import MarketplacePage from "@/pages/user/MarketplacePage"
import ProfilePage from "@/pages/user/ProfilePage" // 👈 1. Added Import

// admin pages
import AdminLayout from "@/layouts/AdminLayout"
import AdminDashboardPage from "@/pages/admin/AdminDashboardPage"
import AdminUsersPage from "@/pages/admin/AdminUsersPage"
import AdminSpeciesPage from "@/pages/admin/AdminSpeciesPage"
import AdminProductsPage from "@/pages/admin/AdminProductsPage"
import AdminCategoriesPage from "@/pages/admin/AdminCategoriesPage"
import AdminCommunityPage from "@/pages/admin/AdminCommunityPage"
import AdminAnalyticsPage from "@/pages/admin/AdminAnalyticsPage"
import AdminSettingsPage from "@/pages/admin/AdminSettingsPage"

// authentication
import ProtectedRoute from "./ProtectedRoute"

function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-5xl font-bold text-green-800">
        404
      </h1>

      <p className="text-gray-600">
        Sorry, this page doesn't exist.
      </p>

      <Link to="/" className="text-green-700 underline">
        Return Home
      </Link>
    </main>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/gardens" element={<GardensPage />} />
          <Route path="/gardens/:gardenId" element={<GardenDetailsPage />} />
          <Route
            path="/gardens/:gardenId/plants/:plantId"
            element={<PlantDetailsPage />}
          />
          <Route path="/plant-health" element={<PlantHealthPage />} />
          <Route path="/reminders" element={<RemindersPage />} />
          <Route path="/greenmind" element={<GreenMindPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="species" element={<AdminSpeciesPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="community" element={<AdminCommunityPage />} />
        <Route path="analytics" element={<AdminAnalyticsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes