'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Check,
  EnvelopeSimple,
  Storefront,
  Compass,
  ArrowUpRight,
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { SubscribeButton } from '@/components/subscription/subscribe-button'
import {
  HeroCenterpieceVisual,
  CategorySlideshowSection,
  SpotlightShowcasePanel,
  EcosystemHorizonShowcase,
} from '@/components/landing/collabsta-visuals'
import {
  DiscoverCollaborateScaleSections,
  PlatformEmblem,
  PlatformEmblemKind,
  WhyTrustAndQuotes,
} from '@/components/landing/collabsta-sections'

const platformCards: {
  featured: boolean
  emblem: PlatformEmblemKind
  title: string
  description: string
  tags: string[]
  cta: string
  href: string
}[] = [
  {
    featured: true,
    emblem: 'verified',
    title: 'Verified Creators',
    description: 'Curated talent across tech, lifestyle & fashion.',
    tags: ['Reels', 'YouTube'],
    cta: 'Explore Creators',
    href: '/explore',
  },
  {
    featured: false,
    emblem: 'instant',
    title: 'Instant Booking',
    description: 'Book fixed-scope creator deliverables in minutes.',
    tags: ['Fixed Scope', 'Deadlines'],
    cta: 'Browse Services',
    href: '/explore',
  },
  {
    featured: false,
    emblem: 'escrow',
    title: 'Escrow Protection',
    description: 'Payouts release safely once deliverables are approved.',
    tags: ['Razorpay', 'Milestone', 'Protected'],
    cta: 'Start Safely',
    href: '/auth/signup',
  },
  {
    featured: false,
    emblem: 'nemotron',
    title: 'AI Creator Match',
    description: 'Pair campaign briefs with niche-aligned influencers.',
    tags: ['Nemotron 3.5'],
    cta: 'Try Brand Match',
    href: '/dashboard/brand',
  },
  {
    featured: false,
    emblem: 'storefront',
    title: 'Creator Storefront',
    description: 'Shareable link with packages, media kit & rates.',
    tags: ['collabsta.bio'],
    cta: 'Claim Handle',
    href: '/auth/signup',
  },
  {
    featured: false,
    emblem: 'analytics',
    title: 'Live Analytics',
    description: 'Real-time storefront views, orders & ROI metrics.',
    tags: ['Creator Studio'],
    cta: 'Open Dashboard',
    href: '/dashboard/influencer',
  },
]

export default function HomePage() {
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      toast.error('Please fill out all fields before sending.')
      return
    }
    toast.success('Thanks! Our partnerships team will get back to you shortly.')
    setContactForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen page-ambient-bg text-zinc-100">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-10 sm:pt-20 pb-10 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-aurora-bg"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06050b] to-transparent"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mx-auto max-w-4xl text-3xl sm:text-5xl md:text-[3.35rem] font-semibold tracking-tight leading-[1.1] text-white">
            Effortless Collabs for{' '}
            <span className="text-violet-300">Creators &amp; Brands</span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base text-zinc-300/85 leading-relaxed">
            Discover verified creators, lock transparent deliverables, and automate escrow payouts without agency friction.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link href="/auth/signup" className="pill-btn-white px-6 py-2.5 text-xs">
              Get Started
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              Explore directory <ArrowUpRight className="h-3.5 w-3.5 text-violet-400" />
            </Link>
          </div>

          <HeroCenterpieceVisual />
        </div>
      </section>

      {/* 2. Luminous Iris-Violet Spotlight Panel */}
      <SpotlightShowcasePanel />

      {/* 3. Dedicated Categories Showcase Slideshow */}
      <CategorySlideshowSection />

      {/* 3. About Horizon Showcase */}
      <section id="about" className="relative pt-14 sm:pt-20 pb-12 sm:pb-16">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-12 sm:mb-14">
            <div className="pill-badge mb-5">
              <span className="violet-dot" />
              <span>About Us</span>
            </div>

            <h2 className="max-w-3xl text-2xl sm:text-4xl md:text-[2.45rem] font-medium tracking-tight leading-[1.24]">
              <span className="text-white">Collabsta is a direct creator marketplace enabling </span>
              <span className="text-zinc-500">
                transparent service bookings and escrow-protected payouts to brands anywhere without agency gatekeepers.
              </span>
            </h2>
          </div>

          <EcosystemHorizonShowcase />
        </div>
      </section>

      {/* 4. Discover · Collaborate · Scale Evervault-style Pillars */}
      <DiscoverCollaborateScaleSections />

      {/* 5. Why Trust Us — Powered by Platform 3x2 Dark-Violet Bento Grid */}
      <section id="platform" className="relative py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-dot-matrix opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_75%)]"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12 text-center flex flex-col items-center">
            <div className="pill-badge mb-4">
              <span className="violet-dot" />
              <span>Platform</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Why <span className="text-violet-400">trust us?</span>
            </h2>
            <p className="mt-2.5 max-w-md text-xs sm:text-sm text-zinc-400">
              Collabsta builds transparent creator tooling, escrow safeguards, and AI matching right into every campaign.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {platformCards.map((card) => (
              <div
                key={card.title}
                className={`group flex flex-col justify-between rounded-2xl p-6 ${
                  card.featured ? 'bento-card-featured' : 'bento-card'
                }`}
              >
                <div className="flex flex-col items-center text-center">
                  <PlatformEmblem kind={card.emblem} featured={card.featured} />

                  <h3 className="text-base font-semibold text-white">{card.title}</h3>
                  <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed max-w-[240px]">
                    {card.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-[#0e0c18] px-3 py-1 text-[10px] font-medium text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <ShimmerButton
                    href={card.href}
                    variant={card.featured ? 'primary' : 'secondary'}
                    showArrow={false}
                    className="w-full [&>span]:w-full [&>span]:py-2.5 [&>span]:text-xs"
                  >
                    {card.cta}
                  </ShimmerButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Social Proof Quotes */}
      <WhyTrustAndQuotes />

      {/* 7. Transparent Pricing Section */}
      <section id="pricing" className="relative py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-dot-matrix opacity-35 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_75%)]"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-10 sm:mb-12">
            <div className="pill-badge">
              <span className="violet-dot" />
              <span>Pricing</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {/* Nano / Micro */}
            <div className="bento-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <h3 className="text-base font-semibold text-white">Nano / Micro</h3>
                <p className="mt-1 text-xs text-zinc-400">For growing creators</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-white">Free</span>
                  <span className="text-xs text-zinc-500">/month</span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-violet-400">1 month free trial</p>

                <ul className="mt-5 space-y-2.5">
                  {[
                    'Up to 100K followers',
                    'Unlimited service packages',
                    'Portfolio showcase',
                    'Basic storefront analytics',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                      <Check className="h-3.5 w-3.5 text-violet-400 shrink-0 mt-0.5" weight="bold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <SubscribeButton
                  planType="free"
                  planName="Nano/Micro"
                  price={0}
                  variant="secondary"
                  className="w-full [&>span]:w-full [&>span]:py-2.5 [&>span]:text-xs"
                />
              </div>
            </div>

            {/* Established Creator (Featured) */}
            <div className="bento-card-featured relative flex flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-white">Established Creator</h3>
                  <span className="rounded-full bg-violet-600/30 border border-violet-400/30 px-2.5 py-0.5 text-[10px] font-semibold text-violet-200">
                    Popular
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-300/80">For creators with 100K+ reach</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-white">₹199</span>
                  <span className="text-xs text-zinc-400">/month</span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-violet-300">Monthly Razorpay billing</p>

                <ul className="mt-5 space-y-2.5">
                  {[
                    '100K+ follower storefronts',
                    'Priority search ranking',
                    'Advanced analytics',
                    'Verified creator badge',
                    'Priority support',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-zinc-200">
                      <Check className="h-3.5 w-3.5 text-violet-300 shrink-0 mt-0.5" weight="bold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <SubscribeButton
                  planType="creator_pro"
                  planName="Established Creator"
                  price={199}
                  variant="primary"
                  className="w-full [&>span]:w-full [&>span]:py-2.5 [&>span]:text-xs"
                />
              </div>
            </div>

            {/* Brand */}
            <div className="bento-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <h3 className="text-base font-semibold text-white">Brand</h3>
                <p className="mt-1 text-xs text-zinc-400">For teams &amp; agencies</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-white">₹299</span>
                  <span className="text-xs text-zinc-500">/month</span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-violet-400">Full creator directory</p>

                <ul className="mt-5 space-y-2.5">
                  {[
                    'Access all verified creators',
                    'AI-powered creator matching',
                    'Campaign order tracking',
                    'ROI & spend dashboard',
                    'Dedicated support',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                      <Check className="h-3.5 w-3.5 text-violet-400 shrink-0 mt-0.5" weight="bold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <SubscribeButton
                  planType="brand"
                  planName="Brand"
                  price={299}
                  variant="secondary"
                  className="w-full [&>span]:w-full [&>span]:py-2.5 [&>span]:text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Oversized COLLABSTA Watermark & Contact Us Section */}
      <section id="contact" className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-2 flex justify-center overflow-hidden select-none"
        >
          <span className="font-display watermark-fade whitespace-nowrap text-[2.4rem] sm:text-[6rem] md:text-[8rem] font-bold tracking-[0.14em] sm:tracking-[0.16em] leading-none">
            COLLABSTA
          </span>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="pill-badge">
                <span className="violet-dot" />
                <span>Contact us</span>
              </div>

              <div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Contact us
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
                  You can reach the Collabsta creator &amp; partnerships team at{' '}
                  <a href="mailto:hello@collabsta.bio" className="text-violet-400 hover:text-violet-300">
                    hello@collabsta.bio
                  </a>
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href="mailto:hello@collabsta.bio"
                  className="bento-card group flex items-center justify-between rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-[#12101d] text-zinc-300">
                      <EnvelopeSimple className="h-4 w-4" weight="duotone" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">Email us</p>
                      <p className="text-xs text-zinc-400">hello@collabsta.bio</p>
                    </div>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)] group-hover:bg-violet-500 transition-colors">
                    <ArrowUpRight className="h-4 w-4" weight="bold" />
                  </span>
                </a>

                <Link
                  href="/explore"
                  className="bento-card group flex items-center justify-between rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-[#12101d] text-zinc-300">
                      <Compass className="h-4 w-4" weight="duotone" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">Explore Directory</p>
                      <p className="text-xs text-zinc-400">Browse vetted creators</p>
                    </div>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)] group-hover:bg-violet-500 transition-colors">
                    <ArrowUpRight className="h-4 w-4" weight="bold" />
                  </span>
                </Link>

                <Link
                  href="/auth/signup"
                  className="bento-card group flex items-center justify-between rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-[#12101d] text-zinc-300">
                      <Storefront className="h-4 w-4" weight="duotone" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">Launch Storefront</p>
                      <p className="text-xs text-zinc-400">Claim collabsta.bio handle</p>
                    </div>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)] group-hover:bg-violet-500 transition-colors">
                    <ArrowUpRight className="h-4 w-4" weight="bold" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right column */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleContactSubmit}
                className="bento-card rounded-2xl p-4 sm:p-5 space-y-3"
              >
                <input
                  id="contact-name"
                  type="text"
                  aria-label="Name"
                  placeholder="Name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full rounded-xl border border-white/[0.06] bg-[#110f1b] px-4 py-3 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-violet-500/50 focus:outline-none"
                />

                <input
                  id="contact-email"
                  type="email"
                  aria-label="Email"
                  placeholder="Email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full rounded-xl border border-white/[0.06] bg-[#110f1b] px-4 py-3 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-violet-500/50 focus:outline-none"
                />

                <textarea
                  id="contact-message"
                  rows={5}
                  aria-label="Message"
                  placeholder="Message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-white/[0.06] bg-[#110f1b] px-4 py-3 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-violet-500/50 focus:outline-none"
                />

                <ShimmerButton
                  type="submit"
                  showArrow={false}
                  className="w-full pt-1 [&>span]:w-full [&>span]:py-2.5 [&>span]:text-xs"
                >
                  Send Message
                </ShimmerButton>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Luminous Closing Horizon CTA Banner */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="violet-horizon-cta max-w-5xl mx-auto rounded-[28px] px-6 py-16 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Discover, Book, <span className="text-violet-200">Scale.</span>
          </h2>
          <p className="mt-3 max-w-md mx-auto text-xs sm:text-sm text-zinc-300/85">
            The creator marketplace built for brands and creators who move fast.
          </p>
          <div className="mt-7 flex justify-center">
            <Link href="/auth/signup" className="pill-btn-white px-6 py-2.5 text-xs">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Structured Multi-Column Footer */}
      <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#040308] py-12 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-10 border-b border-white/[0.06]">
            <div className="col-span-2 sm:col-span-1 space-y-3">
              <Link href="/" className="flex items-center gap-2">
                <img src="/collabsta24.png" alt="Collabsta" className="w-6 h-6 rounded-full object-cover" />
                <span className="font-display font-semibold text-sm text-white">Collabsta</span>
              </Link>
              <p className="text-xs text-zinc-500 max-w-[200px]">
                Direct creator storefronts, Nemotron matching &amp; escrow-protected campaigns.
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <p className="font-semibold text-white">Platform</p>
              <div className="flex flex-col gap-2 text-zinc-400">
                <Link href="/explore" className="hover:text-white transition-colors">Explore Creators</Link>
                <Link href="/#about" className="hover:text-white transition-colors">About Us</Link>
                <Link href="/#platform" className="hover:text-white transition-colors">Features</Link>
                <Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <p className="font-semibold text-white">Workspaces</p>
              <div className="flex flex-col gap-2 text-zinc-400">
                <Link href="/dashboard/influencer" className="hover:text-white transition-colors">Creator Studio</Link>
                <Link href="/dashboard/brand" className="hover:text-white transition-colors">Brand Workspace</Link>
                <Link href="/auth/signup" className="hover:text-white transition-colors">Claim Handle</Link>
                <Link href="/auth/login" className="hover:text-white transition-colors">Sign In</Link>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <p className="font-semibold text-white">Connect</p>
              <div className="flex flex-col gap-2 text-zinc-400">
                <a href="mailto:hello@collabsta.bio" className="hover:text-white transition-colors">hello@collabsta.bio</a>
                <Link href="/#contact" className="hover:text-white transition-colors">Partnerships</Link>
                <span className="text-zinc-500">Razorpay Escrow</span>
                <span className="text-zinc-500">NVIDIA Nemotron 3.5</span>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
            <p>© 2026 Collabsta Inc. All rights reserved.</p>
            <div className="inline-flex items-center gap-2 text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
