
import { useState } from "react"
import {
  Bot,
  Leaf,
  Send,
  Sparkles,
  User,
  Sprout,
  Droplets,
  Sun,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"

interface Message {
  id: number
  role: "user" | "assistant"
  content: string
}

const suggestions = [
  {
    icon: Droplets,
    title: "Watering advice",
    question: "How often should I water my plants?",
  },
  {
    icon: Sun,
    title: "Sunlight requirements",
    question: "How much sunlight do indoor plants need?",
  },
  {
    icon: Sprout,
    title: "Plant health",
    question: "How can I keep my plants healthy?",
  },
  {
    icon: Leaf,
    title: "Growing tips",
    question: "Give me some beginner gardening tips.",
  },
]

function getDemoResponse(question: string) {
  const text = question.toLowerCase()

  if (text.includes("water")) {
    return "Watering depends on the plant species, pot size, soil, and environment. Check the top layer of soil before watering. If it feels dry, water thoroughly until excess water drains from the bottom. Avoid keeping roots constantly wet."
  }

  if (text.includes("sun") || text.includes("light")) {
    return "Different plants need different amounts of sunlight. Most flowering plants prefer bright light, while plants such as snake plants and pothos can tolerate lower-light conditions. Observe your plant's leaves for signs of too much or too little light."
  }

  if (text.includes("health") || text.includes("healthy")) {
    return "To maintain healthy plants, provide suitable sunlight, water according to their needs, use well-draining soil, and regularly inspect leaves for pests or disease. Consistent care is more important than excessive watering or fertilizing."
  }

  if (text.includes("tip") || text.includes("beginner")) {
    return "Here are some beginner gardening tips: start with easy-to-grow plants, choose pots with drainage holes, learn each plant's sunlight requirements, avoid overwatering, and check your plants regularly."
  }

  return "That's a great gardening question! Plant care depends on the plant species, growing environment, soil, and watering routine. Start by checking the plant's current condition and observing its leaves and soil. This is a simulated GreenMind response; the real gardening AI will be connected to your FastAPI backend later."
}

function GreenMindPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hello! I'm GreenMind, your Plantive gardening assistant. 🌱 Ask me anything about plant care, watering, sunlight, soil, or gardening. How can I help you today?",
    },
  ])

  const [input, setInput] = useState("")

  function sendMessage(message?: string) {
    const question = (message ?? input).trim()

    if (!question) return

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: question,
    }

    const assistantMessage: Message = {
      id: Date.now() + 1,
      role: "assistant",
      content: getDemoResponse(question),
    }

    setMessages((current) => [
      ...current,
      userMessage,
      assistantMessage,
    ])

    setInput("")
  }

  function clearChat() {
    setMessages([
      {
        id: Date.now(),
        role: "assistant",
        content:
          "Hello again! I'm GreenMind. 🌱 What would you like to know about gardening today?",
      },
    ])
  }

  return (
    <div className="flex h-[calc(100vh-7rem)] min-h-[600px] flex-col overflow-hidden rounded-2xl border bg-background shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary p-2.5 text-white">
            <Bot size={23} />
          </div>

          <div>
            <h1 className="font-heading text-lg font-bold">
              GreenMind AI
            </h1>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Gardening Assistant · Demo Mode
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          title="Clear conversation"
          onClick={clearChat}
        >
          <Trash2 size={18} />
        </Button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-7">
        {messages.length === 1 && (
          <div className="mx-auto max-w-2xl py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Sparkles size={30} />
            </div>

            <h2 className="mt-5 font-heading text-2xl font-bold">
              Your personal gardening companion
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Get helpful guidance for growing healthier plants and
              maintaining your garden.
            </p>

            <div className="mt-7 grid gap-3 text-left sm:grid-cols-2">
              {suggestions.map((item) => {
                const Icon = item.icon

                return (
                  <button
                    key={item.title}
                    onClick={() => sendMessage(item.question)}
                    className="flex items-center gap-3 rounded-xl border p-4 text-left transition hover:border-primary hover:bg-secondary"
                  >
                    <div className="rounded-lg bg-secondary p-2 text-primary">
                      <Icon size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Ask GreenMind
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {messages.length > 1 &&
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === "user"
                  ? "flex-row-reverse"
                  : "flex-row"
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  message.role === "assistant"
                    ? "bg-primary text-white"
                    : "bg-secondary text-primary"
                }`}
              >
                {message.role === "assistant" ? (
                  <Bot size={19} />
                ) : (
                  <User size={19} />
                )}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 sm:max-w-[75%] ${
                  message.role === "assistant"
                    ? "rounded-tl-sm bg-muted"
                    : "rounded-tr-sm bg-primary text-white"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
      </div>

      {/* Message Input */}
      <div className="border-t bg-background p-4 sm:p-5">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            sendMessage()
          }}
          className="mx-auto flex max-w-4xl items-center gap-2 rounded-xl border bg-background p-2 shadow-sm focus-within:border-primary"
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask GreenMind about your plants..."
            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none"
          />

          <Button
            type="submit"
            size="icon"
            disabled={!input.trim()}
            title="Send message"
          >
            <Send size={18} />
          </Button>
        </form>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          GreenMind is currently using simulated responses. Always
          verify important plant-care recommendations.
        </p>
      </div>
    </div>
  )
}

export default GreenMindPage
