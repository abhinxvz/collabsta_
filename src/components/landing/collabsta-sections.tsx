'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Quote,
  Sparkles,
  Star,
  Users,
} from 'lucide-react'

export type PlatformEmblemKind =
  | 'verified'
  | 'instant'
  | 'escrow'
  | 'nemotron'
  | 'storefront'
  | 'analytics'

export function PlatformEmblem({
  kind,
  featured = false,
}: {
  kind: PlatformEmblemKind
  featured?: boolean
}) {
  return (
    <div
      className={`mb-5 relative flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
        featured
          ? 'border-violet-300/40 bg-gradient-to-b from-violet-500/35 via-violet-700/25 to-[#120b24] shadow-[0_10px_30px_rgba(124,58,237,0.45),inset_0_1px_0_rgba(255,255,255,0.28)]'
          : 'border-violet-400/25 bg-gradient-to-b from-violet-500/20 via-[#17112b] to-[#0b0816] shadow-[0_8px_24px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.16)]'
      }`}
    >
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7" aria-hidden="true">
        <defs>
          <linearGradient id={`emblem-light-${kind}`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#e9d5ff" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <linearGradient id={`emblem-accent-${kind}`} x1="6" y1="6" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>

        {kind === 'verified' && (
          <>
            <circle cx="13.5" cy="11" r="4.5" fill={`url(#emblem-light-${kind})`} />
            <path
              d="M5.5 24.5C5.5 19.8 9 17 13.5 17C16.1 17 18.4 17.9 19.8 19.5"
              stroke={`url(#emblem-light-${kind})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="22.5" cy="21.5" r="5.5" fill="#7c3aed" stroke="#e9d5ff" strokeWidth="1.4" />
            <path d="M20.2 21.5L21.8 23.1L25 19.9" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {kind === 'instant' && (
          <>
            <circle cx="16" cy="16" r="10.5" fill={`url(#emblem-accent-${kind})`} fillOpacity="0.22" />
            <path
              d="M17.5 4.5L8.5 17.5H15.5L14 27.5L23.5 14H16.5L17.5 4.5Z"
              fill={`url(#emblem-light-${kind})`}
            />
          </>
        )}

        {kind === 'escrow' && (
          <>
            <path
              d="M16 4.5L6.5 8.5V15.5C6.5 21.8 10.6 26.8 16 28.5C21.4 26.8 25.5 21.8 25.5 15.5V8.5L16 4.5Z"
              fill={`url(#emblem-accent-${kind})`}
              fillOpacity="0.32"
              stroke={`url(#emblem-light-${kind})`}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M12.2 16.2L14.9 18.9L20.2 13.4"
              stroke="#ffffff"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {kind === 'nemotron' && (
          <>
            <path
              d="M8.948 12.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V8.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M6.456 14.9s2.164-3.197 6.5-3.533v-1.166C8.153 10.59 4 14.653 4 14.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z"
              transform="translate(2, 1.5) scale(1)"
              fill={`url(#emblem-light-${kind})`}
            />
          </>
        )}

        {kind === 'storefront' && (
          <>
            <path
              d="M6.5 13.5H25.5V24.5C25.5 25.6 24.6 26.5 23.5 26.5H8.5C7.4 26.5 6.5 25.6 6.5 24.5V13.5Z"
              fill={`url(#emblem-accent-${kind})`}
              fillOpacity="0.28"
              stroke={`url(#emblem-light-${kind})`}
              strokeWidth="1.8"
            />
            <path
              d="M5 10L7.2 5.5H24.8L27 10C27 11.9 25.5 13.5 23.5 13.5C22 13.5 20.8 12.6 20.2 11.4C19.6 12.6 18.4 13.5 16.9 13.5C15.5 13.5 14.3 12.6 13.7 11.4C13.1 12.6 11.9 13.5 10.5 13.5C8.5 13.5 5 11.9 5 10Z"
              fill={`url(#emblem-light-${kind})`}
            />
            <rect x="13" y="18.5" width="6" height="8" rx="1.2" fill="#ffffff" />
          </>
        )}

        {kind === 'analytics' && (
          <>
            <rect x="6" y="17.5" width="4.2" height="8" rx="1.4" fill={`url(#emblem-accent-${kind})`} />
            <rect x="13.5" y="13" width="4.2" height="12.5" rx="1.4" fill={`url(#emblem-light-${kind})`} fillOpacity="0.85" />
            <rect x="21" y="8" width="4.2" height="17.5" rx="1.4" fill={`url(#emblem-light-${kind})`} />
            <path d="M6.5 12L14 7.5L19.5 10.2L25.5 5" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </div>
  )
}

const testimonials = [
  {
    quote:
      'Booking vetted creators without endless DM negotiations changed how our launch team operates.',
    author: 'Arjun Mehta',
    role: 'Growth Lead, Kinetik',
  },
  {
    quote:
      'My collabsta.bio storefront replaced messy PDF rate cards and brings inbound escrow orders weekly.',
    author: 'Riya Kapoor',
    role: '420K Fashion & Beauty Creator',
  },
  {
    quote:
      'Nemotron brief matching cut our creator sourcing from two weeks down to a single afternoon.',
    author: 'Neha Verma',
    role: 'Head of Brand Partnerships',
  },
]

export function DiscoverCollaborateScaleSections() {
  const [selectedHandle, setSelectedHandle] = useState('riya')

  return (
    <div className="space-y-16 sm:space-y-32 py-8 sm:py-16">
      {/* Pillar 1: Discover */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">Discover</h2>
          <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
            Source high-fit creators by niche, city, and verified engagement in seconds.
          </p>
        </div>

        {/* Wide luminous panel */}
        <div className="violet-mesh-card rounded-2xl sm:rounded-3xl p-5 sm:p-9 mb-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="min-w-0 lg:col-span-5 space-y-3">
              <h3 className="text-xl font-semibold text-white">Smart Creator Directory</h3>
              <p className="text-xs sm:text-sm text-zinc-300/85 leading-relaxed">
                Search across vetted influencer storefronts with real follower bands, location filters, and verified badges before sending a single brief.
              </p>
              <div className="pt-2">
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                >
                  Open Directory <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7 rounded-2xl border border-white/12 bg-[#090713]/85 backdrop-blur-md p-3.5 sm:p-4 font-mono text-[11px] text-zinc-300">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 mb-3 text-[10px] text-zinc-400">
                <span className="truncate">GET /explore?niche=Beauty&amp;verified=true</span>
                <span className="shrink-0 text-emerald-400">200 OK</span>
              </div>
              <div className="space-y-2">
                {[
                  { name: '@ananya.glow', niche: '#Beauty', rate: '₹9,500', score: '4.9' },
                  { name: '@kabir.builds', niche: '#Tech', rate: '₹18,000', score: '4.8' },
                  { name: '@zoya.drapes', niche: '#Fashion', rate: '₹14,000', score: '5.0' },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-2.5 sm:px-3 py-2"
                  >
                    <span className="text-white truncate">{row.name}</span>
                    <span className="text-violet-300 shrink-0">{row.niche}</span>
                    <span className="hidden sm:inline text-zinc-400">{row.rate}</span>
                    <span className="inline-flex items-center gap-1 text-amber-400 shrink-0">
                      {row.score}
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2-col asymmetric split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Interactive Storefront Preview */}
          <div className="bento-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Storefront Links</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Every creator gets a conversion-focused bio storefront showcasing live packages and ratings.
              </p>
              <Link
                href="/auth/signup"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-violet-400/40"
              >
                Claim Link <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0d0a18] p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex min-w-0 items-center gap-1 rounded-xl border border-white/10 bg-[#141024] px-2.5 sm:px-3 py-1.5 text-xs font-mono text-violet-200 flex-1">
                  <span className="text-zinc-500 shrink-0">collabsta.bio/</span>
                  <input
                    type="text"
                    aria-label="Preview handle"
                    value={selectedHandle}
                    onChange={(e) =>
                      setSelectedHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))
                    }
                    className="min-w-0 w-full bg-transparent text-base sm:text-xs text-white focus:outline-none"
                  />
                </div>
                <Link
                  href="/auth/signup"
                  className="shrink-0 rounded-xl bg-violet-600 px-3 py-2 text-[11px] font-semibold text-white hover:bg-violet-500 transition-colors"
                >
                  Claim
                </Link>
              </div>
              <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                <span>Status: Available</span>
                <span className="text-emerald-400">Ready in 60s</span>
              </div>
            </div>
          </div>

          {/* Nemotron Match Engine Card */}
          <div className="bento-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Nemotron AI Match</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                NVIDIA Nemotron 3.5 scores briefs against creator niches, audience geo, and deliverable history.
              </p>
              <Link
                href="/dashboard/brand"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-violet-400/40"
              >
                Try AI Match <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 rounded-2xl border border-white/10 bg-[#0d0a18] p-4 sm:p-5">
              {['#Fashion', '#Beauty', '#Tech', '#Art'].map((pill) => (
                <span
                  key={pill}
                  className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 text-[10px] font-semibold text-violet-200 shadow-[0_0_20px_rgba(124,58,237,0.18)]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Micro highlights */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-400">
          <div className="flex items-start gap-2.5">
            <Compass className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
            <span>Filter by follower reach, city &amp; verified badge without spreadsheet exports.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Sparkles className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
            <span>Save curated search views and shortlist top creators directly in Brand Studio.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Users className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
            <span>Instant storefront previews across desktop and mobile before checkout.</span>
          </div>
        </div>
      </section>

      {/* Pillar 2: Collaborate */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">Collaborate</h2>
          <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
            Lock briefs, manage revisions, and protect payouts inside one verified workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left tall luminous purple panel */}
          <div className="violet-mesh-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between sm:min-h-[340px]">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold text-white">Escrow Vault</h3>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white">
                  Razorpay
                </span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-zinc-200/85 leading-relaxed">
                Every brand booking deposits funds safely into escrow. Creators create with peace of mind; brands approve deliverables before payout release.
              </p>
              <div className="mt-4">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                >
                  Start Order <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/15 bg-black/45 backdrop-blur-md p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-zinc-300">
                <span>1. Brand Deposits Order</span>
                <span className="font-mono text-emerald-300">LOCKED</span>
              </div>
              <div className="flex items-center justify-between text-zinc-300">
                <span>2. Creator Ships Deliverable</span>
                <span className="font-mono text-violet-300">REVIEW</span>
              </div>
              <div className="flex items-center justify-between text-white font-medium">
                <span>3. Brand Approves &amp; Releases</span>
                <span className="font-mono text-emerald-400">PAID 90%</span>
              </div>
            </div>
          </div>

          {/* Right brief workflow card */}
          <div className="bento-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between sm:min-h-[340px]">
            <div>
              <h3 className="text-xl font-semibold text-white">Briefs &amp; Deliverables</h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Generate structured campaign briefs with AI Help inside any service checkout and track status updates without chasing messages.
              </p>
              <div className="mt-4">
                <Link
                  href="/dashboard/influencer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-200 hover:border-violet-400/40"
                >
                  View Creator Studio <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0d0a18] p-4 font-mono text-[11px] space-y-2">
              <div className="text-zinc-500">{'// Campaign Deliverable Checklist'}</div>
              {[
                'Hook + 45s Vertical Edit (1080p)',
                'Product Tagging + Tracked UTM Link',
                '2 Rounds Included Revisions',
              ].map((step) => (
                <div key={step} className="flex items-center gap-2 text-zinc-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-violet-400 shrink-0" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 3: Scale */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">Scale</h2>
          <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
            Turn single creator tests into repeatable multi-channel launches across every social vertical.
          </p>
        </div>

        <div className="violet-mesh-panel rounded-2xl sm:rounded-3xl p-5 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-xl font-semibold text-white">Unified Campaign ROI</h3>
              <p className="text-xs sm:text-sm text-zinc-200/85 leading-relaxed">
                Track storefront impressions, pending orders, saved creators, and total campaign spend cleanly from your Influencer or Brand dashboard.
              </p>
              <div className="pt-2">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                >
                  Create Workspace <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { label: 'Peak Reach', val: '5.9M+', sub: 'Views' },
                { label: 'Payout Safety', val: '100%', sub: 'Escrow' },
                { label: 'Creator Fee', val: 'Zero', sub: 'Markup' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl sm:rounded-2xl border border-white/12 bg-black/45 backdrop-blur-md p-2.5 sm:p-4 text-center"
                >
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-zinc-400">{stat.label}</p>
                  <p className="mt-1 sm:mt-1.5 text-lg sm:text-2xl font-bold text-white">{stat.val}</p>
                  <p className="mt-0.5 sm:mt-1 text-[10px] text-violet-300">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function WhyTrustAndQuotes() {
  const [quoteIdx, setQuoteIdx] = useState(0)
  const activeQuote = testimonials[quoteIdx]

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Quote + Pill Author Switcher */}
        <div className="bento-card rounded-2xl sm:rounded-3xl px-5 py-9 sm:px-12 sm:py-12 text-center">
          <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
            <Quote className="h-4 w-4" />
          </div>
          <blockquote className="mx-auto max-w-2xl text-base sm:text-2xl font-medium tracking-tight text-white leading-snug">
            &ldquo;{activeQuote.quote}&rdquo;
          </blockquote>
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {testimonials.map((t, idx) => {
              const active = idx === quoteIdx
              return (
                <button
                  key={t.author}
                  type="button"
                  onClick={() => setQuoteIdx(idx)}
                  className={`max-w-full rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs transition-all ${
                    active
                      ? 'border border-violet-400/45 bg-violet-500/20 text-white'
                      : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <span className="font-semibold">{t.author}</span>{' '}
                  <span className="text-zinc-400">· {t.role}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
