
import { useMemo, useState } from "react"
// import type { FormEvent } from "react"
import {
  Search,
  MessageSquare,
  Heart,
  Eye,
  Trash2,
  X,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ShieldCheck,
  Filter,
  User,
} from "lucide-react"

type PostStatus = "Published" | "Under Review" | "Hidden"

interface CommunityPost {
  id: number
  author: string
  email: string
  title: string
  content: string
  category: string
  likes: number
  comments: number
  views: number
  status: PostStatus
  createdAt: string
  reportCount: number
}

const STORAGE_KEY = "plantive-admin-community-demo"

const initialPosts: CommunityPost[] = [
  {
    id: 1,
    author: "Sarah Ahmed",
    email: "sarah@example.com",
    title: "My balcony garden transformation",
    content:
      "After three months of consistent care, my small balcony has become a beautiful green space. I started with a few herbs and gradually added flowering plants. My biggest lesson is to understand each plant's sunlight and watering needs.",
    category: "Gardening Tips",
    likes: 42,
    comments: 12,
    views: 186,
    status: "Published",
    createdAt: "2026-12-22",
    reportCount: 0,
  },
  {
    id: 2,
    author: "Rahim Khan",
    email: "rahim@example.com",
    title: "How do I treat yellow leaves?",
    content:
      "Several leaves on my tomato plants are turning yellow. I water them regularly, but the problem is getting worse. Has anyone experienced this issue?",
    category: "Plant Problems",
    likes: 18,
    comments: 9,
    views: 94,
    status: "Published",
    createdAt: "2026-12-21",
    reportCount: 0,
  },
  {
    id: 3,
    author: "Nusrat Jahan",
    email: "nusrat@example.com",
    title: "My first successful rose bloom!",
    content:
      "Finally got my first rose bloom after weeks of patience. Sharing this little gardening achievement with everyone!",
    category: "Showcase",
    likes: 76,
    comments: 21,
    views: 302,
    status: "Published",
    createdAt: "2026-12-20",
    reportCount: 0,
  },
  {
    id: 4,
    author: "Anonymous User",
    email: "anonymous@example.com",
    title: "Suspicious promotional content",
    content:
      "Visit this external website for guaranteed gardening results. This post has been flagged for review by community members.",
    category: "General",
    likes: 2,
    comments: 0,
    views: 25,
    status: "Under Review",
    createdAt: "2026-12-19",
    reportCount: 4,
  },
  {
    id: 5,
    author: "Tanvir Hasan",
    email: "tanvir@example.com",
    title: "Best soil mix for indoor plants?",
    content:
      "I am looking for recommendations for a good soil mix for indoor plants such as pothos and snake plants. What works best for your collection?",
    category: "Questions",
    likes: 15,
    comments: 7,
    views: 112,
    status: "Published",
    createdAt: "2026-12-18",
    reportCount: 0,
  },
  {
    id: 6,
    author: "Demo Moderator",
    email: "moderator@example.com",
    title: "Previously hidden post",
    content:
      "This is a sample post that has been hidden by an administrator.",
    category: "General",
    likes: 0,
    comments: 0,
    views: 14,
    status: "Hidden",
    createdAt: "2026-12-17",
    reportCount: 1,
  },
]

const categories = [
  "All",
  "Gardening Tips",
  "Plant Problems",
  "Showcase",
  "Questions",
  "General",
]

function loadPosts(): CommunityPost[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed: unknown = JSON.parse(saved)

      if (Array.isArray(parsed)) {
        return parsed as CommunityPost[]
      }
    }
  } catch {
    // Use sample posts when saved data cannot be read.
  }

  return initialPosts
}

function AdminCommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>(loadPosts)
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null)

  const publishedCount = posts.filter(
    (post) => post.status === "Published",
  ).length

  const reviewCount = posts.filter(
    (post) => post.status === "Under Review",
  ).length

  const hiddenCount = posts.filter(
    (post) => post.status === "Hidden",
  ).length

  const totalReports = posts.reduce(
    (total, post) => total + post.reportCount,
    0,
  )

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        post.title.toLowerCase().includes(searchText) ||
        post.content.toLowerCase().includes(searchText) ||
        post.author.toLowerCase().includes(searchText)

      const matchesCategory =
        categoryFilter === "All" || post.category === categoryFilter

      const matchesStatus =
        statusFilter === "All" || post.status === statusFilter

      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [posts, search, categoryFilter, statusFilter])

  function savePosts(updatedPosts: CommunityPost[]) {
    setPosts(updatedPosts)

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedPosts),
    )

    if (selectedPost) {
      const updatedSelectedPost = updatedPosts.find(
        (post) => post.id === selectedPost.id,
      )

      setSelectedPost(updatedSelectedPost ?? null)
    }
  }

  function updatePostStatus(id: number, status: PostStatus) {
    savePosts(
      posts.map((post) =>
        post.id === id ? { ...post, status } : post,
      ),
    )
  }

  function deletePost(id: number) {
    const post = posts.find((item) => item.id === id)

    if (!post) return

    const confirmed = window.confirm(
      `Permanently delete "${post.title}"?`,
    )

    if (!confirmed) return

    savePosts(posts.filter((item) => item.id !== id))
  }

  function getStatusStyle(status: PostStatus) {
    switch (status) {
      case "Published":
        return "bg-green-100 text-green-700"
      case "Under Review":
        return "bg-amber-100 text-amber-700"
      case "Hidden":
        return "bg-gray-100 text-gray-600"
    }
  }

  function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Heading */}
      <div>
        <h1 className="font-heading text-2xl font-bold tracking-tight">
          Community Management
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review community discussions and moderate user-generated content.
        </p>
      </div>

      {/* Demo notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <ShieldCheck size={19} className="mt-0.5 shrink-0" />
        <p>
          <strong>Demo mode:</strong> All moderation actions affect only
          sample posts stored in your browser.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Posts",
            value: posts.length,
            icon: MessageSquare,
          },
          {
            label: "Published",
            value: publishedCount,
            icon: CheckCircle2,
          },
          {
            label: "Under Review",
            value: reviewCount,
            icon: Clock,
          },
          {
            label: "Reported Content",
            value: totalReports,
            icon: AlertTriangle,
          },
        ].map((stat, index) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              style={{ animationDelay: `${index * 80}ms` }}
              className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both rounded-xl border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {stat.label}
                </p>
                <div className="rounded-lg bg-secondary p-2 text-primary">
                  <Icon size={19} />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold tabular-nums">
                {stat.value}
              </p>
            </div>
          )
        })}
      </div>

      {/* Additional summary */}
      <div className="flex flex-wrap gap-4 rounded-xl border bg-card p-4 text-sm">
        <span className="text-muted-foreground">
          Hidden posts: <strong className="text-foreground">{hiddenCount}</strong>
        </span>
        <span className="text-muted-foreground">
          Total likes:{" "}
          <strong className="text-foreground">
            {posts.reduce((total, post) => total + post.likes, 0)}
          </strong>
        </span>
        <span className="text-muted-foreground">
          Total comments:{" "}
          <strong className="text-foreground">
            {posts.reduce((total, post) => total + post.comments, 0)}
          </strong>
        </span>
      </div>

      {/* Filters */}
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
              placeholder="Search posts or authors..."
              className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-primary"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            className="rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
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
            className="rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="All">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Under Review">Under Review</option>
            <option value="Hidden">Hidden</option>
          </select>
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Community Posts</h2>
          <span className="text-sm text-muted-foreground">
            {filteredPosts.length} post(s) found
          </span>
        </div>

        {filteredPosts.length > 0 ? (
          <div className="space-y-3">
            {filteredPosts.map((post, index) => (
              <div
                key={post.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both rounded-xl border bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(post.status)}`}
                      >
                        {post.status}
                      </span>
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">
                        {post.category}
                      </span>
                      {post.reportCount > 0 && (
                        <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">
                          {post.reportCount} report(s)
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-base font-semibold">
                      {post.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                      {post.content}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <User size={14} />
                        {post.author}
                      </span>
                      <span>{formatDate(post.createdAt)}</span>
                      <span className="inline-flex items-center gap-1">
                        <Heart size={14} />
                        {post.likes}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare size={14} />
                        {post.comments}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye size={14} />
                        {post.views}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    <button
                      onClick={() => setSelectedPost(post)}
                      className="rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                    >
                      View
                    </button>

                    {post.status !== "Published" && (
                      <button
                        onClick={() =>
                          updatePostStatus(post.id, "Published")
                        }
                        className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white transition-all hover:bg-green-700"
                      >
                        Approve
                      </button>
                    )}

                    {post.status !== "Hidden" && (
                      <button
                        onClick={() =>
                          updatePostStatus(post.id, "Hidden")
                        }
                        className="rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                      >
                        Hide
                      </button>
                    )}

                    {post.status === "Hidden" && (
                      <button
                        onClick={() =>
                          updatePostStatus(post.id, "Under Review")
                        }
                        className="rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                      >
                        Restore
                      </button>
                    )}

                    <button
                      onClick={() => deletePost(post.id)}
                      aria-label={`Delete ${post.title}`}
                      className="rounded-lg border p-2 text-destructive transition-colors hover:bg-destructive/10"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed bg-card px-5 py-16 text-center">
            <Filter
              size={36}
              className="mx-auto text-muted-foreground"
            />
            <h3 className="mt-4 font-semibold">No posts found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>

      {/* Post details modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedPost(null)
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border bg-card p-6 shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-bottom-3 duration-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(selectedPost.status)}`}
                >
                  {selectedPost.status}
                </span>
                <h2 className="mt-3 text-xl font-bold">
                  {selectedPost.title}
                </h2>
              </div>

              <button
                onClick={() => setSelectedPost(null)}
                aria-label="Close details"
                className="rounded-lg p-2 transition-colors hover:bg-muted"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span>{selectedPost.author}</span>
              <span>{selectedPost.email}</span>
              <span>{formatDate(selectedPost.createdAt)}</span>
            </div>

            <div className="mt-6 rounded-xl bg-muted/40 p-4">
              <p className="whitespace-pre-wrap text-sm leading-7">
                {selectedPost.content}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Likes", value: selectedPost.likes, icon: Heart },
                {
                  label: "Comments",
                  value: selectedPost.comments,
                  icon: MessageSquare,
                },
                { label: "Views", value: selectedPost.views, icon: Eye },
                {
                  label: "Reports",
                  value: selectedPost.reportCount,
                  icon: AlertTriangle,
                },
              ].map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.label}
                    className="rounded-lg border p-3 text-center"
                  >
                    <Icon
                      size={18}
                      className="mx-auto text-muted-foreground"
                    />
                    <p className="mt-2 font-bold">{item.value}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2 border-t pt-4">
              {selectedPost.status !== "Published" && (
                <button
                  onClick={() =>
                    updatePostStatus(selectedPost.id, "Published")
                  }
                  className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
                >
                  Approve Post
                </button>
              )}

              {selectedPost.status !== "Hidden" && (
                <button
                  onClick={() =>
                    updatePostStatus(selectedPost.id, "Hidden")
                  }
                  className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                >
                  Hide Post
                </button>
              )}

              <button
                onClick={() => setSelectedPost(null)}
                className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminCommunityPage
