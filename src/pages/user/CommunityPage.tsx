
import { useEffect, useState } from "react"
import {
  Heart,
  MessageCircle,
  Plus,
  Sprout,
  Send,
  X,
  Users,
  Image,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

type PostCategory =
  | "Plant Care"
  | "Gardening Tips"
  | "Questions"
  | "Showcase"

interface Comment {
  id: number
  author: string
  content: string
}

interface Post {
  id: number
  author: string
  initials: string
  time: string
  category: PostCategory
  title: string
  content: string
  likes: number
  liked: boolean
  comments: Comment[]
}

const STORAGE_KEY = "plantive-community-demo"

const initialPosts: Post[] = [
  {
    id: 1,
    author: "Sarah Green",
    initials: "SG",
    time: "2 hours ago",
    category: "Showcase",
    title: "My little balcony garden 🌱",
    content:
      "Finally completed my balcony garden! Growing basil, mint, and tomatoes. It's amazing how a small space can become a green paradise.",
    likes: 12,
    liked: false,
    comments: [
      {
        id: 101,
        author: "Alex Morgan",
        content: "Beautiful garden! Your plants look amazing.",
      },
    ],
  },
  {
    id: 2,
    author: "David Miller",
    initials: "DM",
    time: "5 hours ago",
    category: "Questions",
    title: "Why are my tomato leaves turning yellow?",
    content:
      "Some of my tomato plant leaves are turning yellow. I water regularly and keep the plant outside. What could be the reason?",
    likes: 8,
    liked: false,
    comments: [
      {
        id: 102,
        author: "Sarah Green",
        content: "Check soil drainage and make sure you're not overwatering.",
      },
    ],
  },
  {
    id: 3,
    author: "Emma Wilson",
    initials: "EW",
    time: "Yesterday",
    category: "Gardening Tips",
    title: "A simple tip for healthier plants",
    content:
      "Always make sure your pots have proper drainage holes. Excess water can damage roots and cause several plant problems.",
    likes: 21,
    liked: false,
    comments: [],
  },
]

const categories: Array<"All" | PostCategory> = [
  "All",
  "Plant Care",
  "Gardening Tips",
  "Questions",
  "Showcase",
]

const emptyForm = {
  title: "",
  content: "",
  category: "Plant Care" as PostCategory,
}

function loadPosts(): Post[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // Use demo posts if saved data cannot be read.
  }

  return initialPosts
}

function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>(loadPosts)
  const [activeCategory, setActiveCategory] = useState("All")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [commentInputs, setCommentInputs] = useState<Record<number, string>>({})
  const [expandedComments, setExpandedComments] = useState<number[]>([])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
  }, [posts])

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory)

  const totalLikes = posts.reduce(
    (total, post) => total + post.likes,
    0,
  )

  function handleCreatePost(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const newPost: Post = {
      id: Date.now(),
      author: "You",
      initials: "YO",
      time: "Just now",
      category: form.category,
      title: form.title,
      content: form.content,
      likes: 0,
      liked: false,
      comments: [],
    }

    setPosts((current) => [newPost, ...current])
    setForm(emptyForm)
    setIsFormOpen(false)
  }

  function toggleLike(postId: number) {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post,
      ),
    )
  }

  function addComment(postId: number) {
    const content = (commentInputs[postId] ?? "").trim()

    if (!content) return

    const newComment: Comment = {
      id: Date.now(),
      author: "You",
      content,
    }

    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post,
      ),
    )

    setCommentInputs((current) => ({
      ...current,
      [postId]: "",
    }))

    setExpandedComments((current) =>
      current.includes(postId) ? current : [...current, postId],
    )
  }

  function toggleComments(postId: number) {
    setExpandedComments((current) =>
      current.includes(postId)
        ? current.filter((id) => id !== postId)
        : [...current, postId],
    )
  }

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-primary">
            <Sprout size={20} />
            <span className="text-sm font-semibold">
              Grow Together
            </span>
          </div>

          <h1 className="mt-2 font-heading text-3xl font-bold">
            Plantive Community
          </h1>

          <p className="mt-2 text-muted-foreground">
            Share your gardening journey and learn from others.
          </p>
        </div>

        <Button onClick={() => setIsFormOpen(true)}>
          <Plus size={18} />
          Create Post
        </Button>
      </div>

      {/* Community Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-secondary p-3 text-primary">
              <Users size={23} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Community Posts
              </p>
              <p className="text-2xl font-bold">{posts.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-pink-50 p-3 text-pink-600">
              <Heart size={23} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Total Likes
              </p>
              <p className="text-2xl font-bold">{totalLikes}</p>
            </div>
          </CardContent>
        </Card>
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

      {/* Community Feed */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-5">
          {filteredPosts.length === 0 ? (
            <Card>
              <CardContent className="p-10 text-center">
                <Sprout
                  size={36}
                  className="mx-auto text-muted-foreground"
                />
                <h3 className="mt-3 font-semibold">
                  No posts in this category
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Be the first to share something!
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredPosts.map((post) => (
              <Card key={post.id}>
                <CardContent className="space-y-4 p-5">
                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary font-semibold text-primary">
                      {post.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{post.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {post.time}
                      </p>
                    </div>

                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary">
                      {post.category}
                    </span>
                  </div>

                  {/* Post Content */}
                  <div>
                    <h2 className="font-heading text-lg font-bold">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {post.content}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-5 border-t pt-3">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center gap-2 text-sm transition ${
                        post.liked
                          ? "font-semibold text-pink-600"
                          : "text-muted-foreground hover:text-pink-600"
                      }`}
                    >
                      <Heart
                        size={18}
                        fill={post.liked ? "currentColor" : "none"}
                      />
                      {post.likes} Likes
                    </button>

                    <button
                      onClick={() => toggleComments(post.id)}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      <MessageCircle size={18} />
                      {post.comments.length} Comments
                    </button>
                  </div>

                  {/* Comments */}
                  {expandedComments.includes(post.id) && (
                    <div className="space-y-3 border-t pt-4">
                      {post.comments.map((comment) => (
                        <div
                          key={comment.id}
                          className="rounded-lg bg-muted p-3"
                        >
                          <p className="text-xs font-semibold">
                            {comment.author}
                          </p>
                          <p className="mt-1 text-sm">
                            {comment.content}
                          </p>
                        </div>
                      ))}

                      <form
                        onSubmit={(event) => {
                          event.preventDefault()
                          addComment(post.id)
                        }}
                        className="flex gap-2"
                      >
                        <input
                          value={commentInputs[post.id] ?? ""}
                          onChange={(event) =>
                            setCommentInputs((current) => ({
                              ...current,
                              [post.id]: event.target.value,
                            }))
                          }
                          placeholder="Write a comment..."
                          className="min-w-0 flex-1 rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                        />

                        <Button
                          type="submit"
                          size="icon"
                          disabled={!(commentInputs[post.id] ?? "").trim()}
                        >
                          <Send size={17} />
                        </Button>
                      </form>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center gap-2 font-semibold">
                <Sprout size={19} className="text-primary" />
                Community Guidelines
              </div>

              <ul className="space-y-3 text-sm leading-6 text-muted-foreground">
                <li>• Be kind and respectful to everyone.</li>
                <li>• Share helpful and accurate gardening advice.</li>
                <li>• Keep discussions related to gardening.</li>
                <li>• Encourage beginners and experienced gardeners.</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center gap-2 font-semibold">
                <Image size={19} className="text-primary" />
                Share Your Journey
              </div>

              <p className="text-sm leading-6 text-muted-foreground">
                Share your gardening experiences, ask questions,
                and inspire other plant lovers.
              </p>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsFormOpen(true)}
              >
                <Plus size={17} />
                Create a Post
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Create Post Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-background p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold">
                Create Community Post
              </h2>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsFormOpen(false)}
              >
                <X size={20} />
              </Button>
            </div>

            <form
              onSubmit={handleCreatePost}
              className="space-y-4"
            >
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Post Title
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="Give your post a title"
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      category: event.target.value as PostCategory,
                    })
                  }
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm"
                >
                  <option>Plant Care</option>
                  <option>Gardening Tips</option>
                  <option>Questions</option>
                  <option>Showcase</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Your Post
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.content}
                  onChange={(event) =>
                    setForm({ ...form, content: event.target.value })
                  }
                  placeholder="Share your gardening experience..."
                  className="w-full resize-none rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsFormOpen(false)}
                >
                  Cancel
                </Button>

                <Button type="submit">
                  <Plus size={17} />
                  Publish Post
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default CommunityPage
