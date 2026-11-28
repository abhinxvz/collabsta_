'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { MessageSquare, X, Send, Loader2, Sparkles, Bot, User } from 'lucide-react'
import { useAuthStore } from '@/store/auth'

interface Message {
  role: 'user' | 'assistant'
  content: string
  provider?: string
}

interface AIChatProps {
  userRole?: 'influencer' | 'brand' | 'visitor'
}

export function AIChat({ userRole }: AIChatProps) {
  const { user } = useAuthStore()
  const effectiveRole: 'influencer' | 'brand' | 'visitor' =
    userRole || user?.role || 'visitor'

  const [isOpen, setIsOpen] = useState(false)
  const [showGreeting, setShowGreeting] = useState(true)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim()
    if (!text || loading) return

    if (!overrideText) setInput('')
    setShowGreeting(false)
    setMessages((prev) => [...prev, { role: 'user', content: text }])
    setLoading(true)

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          context: messages.slice(-8).map((m) => ({ role: m.role, content: m.content })),
          role: effectiveRole,
        }),
      })

      const data = await res.json()

      if (data.response) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.response, provider: data.provider },
        ])
      } else {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' },
        ])
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const suggestions =
    effectiveRole === 'influencer'
      ? [
          'How should I price my Reels packages?',
          'Help me write a strong creator bio',
          'Tips to get more brand bookings',
        ]
      : effectiveRole === 'brand'
      ? [
          'How do I pick the right creators?',
          'Help me write a campaign brief',
          'How does escrow protection work?',
        ]
      : [
          'Find creators in #Fashion or #Beauty',
          'Compare Collabsta pricing plans',
          'How do escrow brand bookings work?',
        ]

  return (
    <>
      {/* Greeting Bubble inspired by reference floating corner concierge */}
      {!isOpen && showGreeting && (
        <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-5 z-50 max-w-[235px] sm:max-w-[260px] animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="relative rounded-2xl border border-violet-400/25 bg-[#0e0b18]/95 backdrop-blur-xl px-4 py-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-violet-400/40 bg-[#090810] shadow-md overflow-hidden">
              <img src="/collabsta24.png" alt="Collabsta" className="h-5 w-5 rounded-full object-cover" />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setShowGreeting(false)
              }}
              aria-label="Dismiss greeting"
              className="absolute right-2 top-1.5 flex h-6 w-6 items-center justify-center rounded-full text-zinc-500 hover:text-white transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setShowGreeting(false)
                setIsOpen(true)
              }}
              className="mt-1.5 pr-3 text-left text-xs leading-relaxed text-zinc-200 hover:text-white transition-colors"
            >
              Hi! Need help with creator collabs or Nemotron AI matching?
            </button>
          </div>
        </div>
      )}

      {/* Floating Circular Electric-Violet Chat Trigger */}
      <button
        type="button"
        onClick={() => {
          setShowGreeting(false)
          setIsOpen(true)
        }}
        aria-label="Open Collabsta Nemotron AI Chat"
        className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#9333ea] to-[#6d28d9] text-white shadow-[0_0_28px_rgba(147,51,234,0.6),inset_0_1px_0_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 transition-all ${
          isOpen ? 'hidden' : ''
        }`}
      >
        <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      {/* Nemotron Chat Window */}
      {isOpen && (
        <Card className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-5 sm:right-5 z-50 w-auto sm:w-[390px] h-[min(520px,calc(100dvh-5.5rem))] rounded-3xl border border-violet-500/25 bg-[#0a0814]/95 backdrop-blur-xl flex flex-col overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_30px_rgba(124,58,237,0.2)]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/[0.08] bg-[#110c22]/80">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-violet-500 to-violet-700 shadow-[0_0_14px_rgba(124,58,237,0.5)]">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white text-sm leading-none">Collabsta AI</h3>
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Nemotron 3.5
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">NVIDIA Nemotron creator concierge</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center py-4">
                <div className="w-12 h-12 rounded-2xl border border-violet-400/25 bg-violet-500/15 flex items-center justify-center mx-auto mb-3">
                  <Bot className="h-6 w-6 text-violet-300" />
                </div>
                <p className="text-zinc-300 text-xs sm:text-sm mb-4">
                  Ask anything about creators, campaign briefs, escrow payouts, or pricing.
                </p>
                <div className="space-y-2">
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => sendMessage(s)}
                      className="block w-full text-left text-xs p-3 rounded-xl border border-white/[0.07] bg-[#12101d] text-zinc-200 hover:border-violet-400/40 hover:bg-violet-500/15 hover:text-white transition-all"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full border border-violet-400/25 bg-violet-500/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="h-3.5 w-3.5 text-violet-300" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-b from-violet-500 to-violet-700 text-white'
                      : 'border border-white/[0.07] bg-[#131020] text-zinc-200'
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="h-3.5 w-3.5 text-zinc-200" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-2.5">
                <div className="w-7 h-7 rounded-full border border-violet-400/25 bg-violet-500/15 flex items-center justify-center shrink-0">
                  <Bot className="h-3.5 w-3.5 text-violet-300" />
                </div>
                <div className="border border-white/[0.07] bg-[#131020] px-3.5 py-2.5 rounded-2xl">
                  <Loader2 className="h-4 w-4 animate-spin text-violet-400" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3.5 border-t border-white/[0.08] bg-[#0b0816]">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    sendMessage()
                  }
                }}
                placeholder="Ask Collabsta Nemotron AI..."
                className="h-10 rounded-xl bg-[#12101d] border-white/10 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-violet-500"
              />
              <Button
                type="button"
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="h-10 w-10 p-0 rounded-xl bg-gradient-to-b from-violet-500 to-violet-700 hover:brightness-110 text-white shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  )
}
