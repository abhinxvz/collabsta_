'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { X, Send, ArrowUpRight, User } from 'lucide-react'
import { useAuthStore } from '@/store/auth'

interface Message {
  role: 'user' | 'assistant'
  content: string
  provider?: string
}

interface AIChatProps {
  userRole?: 'influencer' | 'brand' | 'visitor'
}

/** Authentic Collabsta twin-wing emblem rendered as crisp vector SVG */
function CollabstaCrest({ className = 'h-5 w-5', idSuffix = 'base' }: { className?: string; idSuffix?: string }) {
  const gradId = `collabsta-crest-grad-${idSuffix}`
  return (
    <svg viewBox="-40 -40 80 86" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="-34" y1="-34" x2="34" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#ddd6fe" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <path
        d="M-34 -34 L-20 -34 L-13 -24 L-13 -2 L0 6 L13 -2 L13 -24 L20 -34 L34 -34 L34 -17 L20 -2 L20 9 L0 21 L-20 9 L-20 -2 L-34 -17 Z"
        fill={`url(#${gradId})`}
      />
      <path d="M0 22 L17 32 L17 41 L0 31 L-17 41 L-17 32 Z" fill={`url(#${gradId})`} />
    </svg>
  )
}

/** Floating launcher orb with Collabsta AI Web ring & neural nodes */
function CollabstaLauncherOrb() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Subtle outer web ring & neural nodes */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="25"
          stroke="rgba(221, 214, 254, 0.35)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line x1="32" y1="5" x2="32" y2="14" stroke="rgba(221, 214, 254, 0.35)" strokeWidth="1" />
        <line x1="32" y1="50" x2="32" y2="59" stroke="rgba(221, 214, 254, 0.35)" strokeWidth="1" />
        <line x1="5" y1="32" x2="14" y2="32" stroke="rgba(221, 214, 254, 0.35)" strokeWidth="1" />
        <line x1="50" y1="32" x2="59" y2="32" stroke="rgba(221, 214, 254, 0.35)" strokeWidth="1" />
        <circle cx="32" cy="7" r="2" fill="#e9d5ff" />
        <circle cx="57" cy="32" r="2" fill="#c4b5fd" />
        <circle cx="32" cy="57" r="2" fill="#c4b5fd" />
        <circle cx="7" cy="32" r="2" fill="#e9d5ff" />
      </svg>
      <CollabstaCrest className="relative z-10 h-6 w-6 sm:h-7 sm:w-7 drop-shadow-[0_2px_8px_rgba(255,255,255,0.35)]" idSuffix="launcher" />
    </div>
  )
}

/** Compact neural-node Collabsta avatar used in chat header, replies, and loading */
function CollabstaNodeAvatar({
  size = 'sm',
  pulse = false,
  idSuffix = 'node',
}: {
  size?: 'sm' | 'md'
  pulse?: boolean
  idSuffix?: string
}) {
  const dims = size === 'md' ? 'h-9 w-9' : 'h-7 w-7'
  const iconDims = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'
  return (
    <div
      className={`relative ${dims} shrink-0 rounded-full border border-violet-400/35 bg-gradient-to-b from-violet-500/30 via-[#17112b] to-[#0b0816] flex items-center justify-center shadow-[0_0_16px_rgba(124,58,237,0.38)] ${
        pulse ? 'pulse-purple' : ''
      }`}
    >
      <svg viewBox="0 0 32 32" fill="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="16" cy="16" r="13.5" stroke="rgba(196, 181, 253, 0.22)" strokeWidth="0.8" strokeDasharray="2 2" />
      </svg>
      <CollabstaCrest className={`relative z-10 ${iconDims}`} idSuffix={idSuffix} />
    </div>
  )
}

/** Interactive-look Collabsta AI Web constellation centerpiece for empty chat state */
function CollabstaAiWebHero() {
  const spokes = [0, 45, 90, 135, 180, 225, 270, 315]
  const webNodes = [
    { label: 'Match', x: 18, y: 22 },
    { label: 'Briefs', x: 82, y: 22 },
    { label: 'Rates', x: 18, y: 78 },
    { label: 'Escrow', x: 82, y: 78 },
  ]

  return (
    <div className="relative mx-auto mb-4 h-36 w-full max-w-[260px] rounded-2xl border border-violet-400/20 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.22)_0%,rgba(13,10,24,0.92)_72%)] overflow-hidden">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {spokes.map((deg) => {
          const rad = (deg * Math.PI) / 180
          const x2 = (50 + 48 * Math.cos(rad)).toFixed(2)
          const y2 = (50 + 48 * Math.sin(rad)).toFixed(2)
          return (
            <line
              key={deg}
              x1="50"
              y1="50"
              x2={x2}
              y2={y2}
              stroke="rgba(167, 139, 250, 0.2)"
              strokeWidth="0.4"
            />
          )
        })}
        {[18, 32, 44].map((r) => (
          <circle
            key={r}
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="rgba(167, 139, 250, 0.22)"
            strokeWidth="0.45"
            strokeDasharray="1.8 1.5"
          />
        ))}
        {webNodes.map((n) => (
          <line
            key={n.label}
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            stroke="rgba(196, 181, 253, 0.45)"
            strokeWidth="0.55"
          />
        ))}
      </svg>

      {/* Center Collabsta AI Hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-violet-300/45 bg-[#120b24]/95 shadow-[0_0_26px_rgba(124,58,237,0.65)]">
        <CollabstaCrest className="h-6 w-6" idSuffix="web-hub" />
      </div>

      {/* Satellite AI Web Nodes */}
      {webNodes.map((node) => (
        <div
          key={node.label}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-[#0d0a18]/90 px-2 py-0.5 text-[10px] font-medium text-violet-200 shadow-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_6px_#a78bfa]" />
          <span>{node.label}</span>
        </div>
      ))}
    </div>
  )
}

function sanitizeChatText(text: string): string {
  return text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').replace(/[ \t]{2,}/g, ' ').trim()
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
          { role: 'assistant', content: sanitizeChatText(String(data.response)), provider: data.provider },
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
      {/* Greeting Bubble */}
      {!isOpen && showGreeting && (
        <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-5 z-50 max-w-[235px] sm:max-w-[260px] animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="relative rounded-2xl border border-violet-400/25 bg-[#0e0b18]/95 backdrop-blur-xl px-4 py-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-violet-400/45 bg-[#120b24] shadow-[0_0_14px_rgba(124,58,237,0.45)]">
              <CollabstaCrest className="h-3.5 w-3.5" idSuffix="greeting" />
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
              Need help with creator collabs or Collabsta AI matching?
            </button>
          </div>
        </div>
      )}

      {/* Floating Collabsta AI Web Orb Trigger */}
      <button
        type="button"
        onClick={() => {
          setShowGreeting(false)
          setIsOpen(true)
        }}
        aria-label="Open Collabsta AI Web Chat"
        className={`group fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex h-13 w-13 sm:h-15 sm:w-15 items-center justify-center rounded-full border border-violet-300/40 bg-gradient-to-b from-[#9333ea] via-[#7c3aed] to-[#4c1d95] text-white shadow-[0_0_32px_rgba(124,58,237,0.65),inset_0_1px_0_rgba(255,255,255,0.35)] hover:scale-105 active:scale-95 transition-all ${
          isOpen ? 'hidden' : ''
        }`}
      >
        <CollabstaLauncherOrb />
        <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#090810] ring-1 ring-violet-400/50">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        </span>
      </button>

      {/* Collabsta AI Web Chat Window */}
      {isOpen && (
        <Card className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-5 sm:right-5 z-50 w-auto sm:w-[390px] h-[min(540px,calc(100dvh-5.5rem))] rounded-3xl border border-violet-500/25 bg-[#0a0814]/95 backdrop-blur-xl flex flex-col overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_30px_rgba(124,58,237,0.2)]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/[0.08] bg-[#110c22]/85">
            <div className="flex items-center gap-2.5">
              <CollabstaNodeAvatar size="md" idSuffix="header" />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white text-sm leading-none">Collabsta AI</h3>
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    AI Web
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">Nemotron 3.5 creator concierge</p>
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
              <div className="text-center py-2">
                <CollabstaAiWebHero />
                <p className="text-zinc-300 text-xs sm:text-sm mb-3.5 px-2">
                  Ask anything about creators, campaign briefs, escrow payouts, or pricing.
                </p>
                <div className="space-y-2">
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => sendMessage(s)}
                      className="group flex w-full items-center justify-between gap-2.5 text-left text-xs p-3 rounded-xl border border-white/[0.07] bg-[#12101d] text-zinc-200 hover:border-violet-400/45 hover:bg-violet-500/15 hover:text-white transition-all"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/15">
                          <CollabstaCrest className="h-2.5 w-2.5" idSuffix={`sugg-${i}`} />
                        </span>
                        <span className="truncate">{s}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-violet-300 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                {msg.role === 'assistant' && (
                  <div className="mt-0.5">
                    <CollabstaNodeAvatar size="sm" idSuffix={`msg-${i}`} />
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
              <div className="flex gap-2.5 items-center">
                <CollabstaNodeAvatar size="sm" pulse idSuffix="loading" />
                <div className="flex items-center gap-2 border border-violet-400/20 bg-[#131020] px-3.5 py-2.5 rounded-2xl">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-300 animate-pulse [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-200 animate-pulse [animation-delay:300ms]" />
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
                placeholder="Ask Collabsta AI Web..."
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
