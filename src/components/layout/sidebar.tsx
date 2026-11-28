'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Package,
  Image as ImageIcon,
  ShoppingCart,
  Settings,
  Search,
  Heart,
  Receipt,
} from 'lucide-react'

const influencerLinks = [
  { href: '/dashboard/influencer', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/influencer/services', label: 'Services', icon: Package },
  { href: '/dashboard/influencer/portfolio', label: 'Portfolio', icon: ImageIcon },
  { href: '/dashboard/influencer/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/dashboard/influencer/settings', label: 'Settings', icon: Settings },
]

const brandLinks = [
  { href: '/dashboard/brand', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/brand/explore', label: 'Explore', icon: Search },
  { href: '/dashboard/brand/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/dashboard/brand/saved', label: 'Saved', icon: Heart },
  { href: '/dashboard/brand/billing', label: 'Billing', icon: Receipt },
]

interface SidebarProps {
  role: 'influencer' | 'brand'
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()
  const links = role === 'influencer' ? influencerLinks : brandLinks

  return (
    <>
      {/* Mobile / Tablet horizontal navigation strip */}
      <div className="lg:hidden sticky top-[61px] z-30 w-full border-b border-violet-500/15 bg-[#080610]/92 backdrop-blur-md px-3 py-2.5">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-all',
                  isActive
                    ? 'bg-violet-600/25 text-violet-200 border border-violet-400/35 shadow-[0_0_14px_rgba(139,92,246,0.22)]'
                    : 'bg-white/[0.03] text-zinc-400 border border-white/8 hover:text-white'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {link.label}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col border-r border-violet-500/15 bg-[#080610]/85 backdrop-blur-md min-h-[calc(100vh-4.5rem)] p-4">
        <div className="mb-4 px-3 pt-1">
          <div className="pill-badge">
            <span className="violet-dot" />
            <span>{role === 'influencer' ? 'Creator Studio' : 'Brand Workspace'}</span>
          </div>
        </div>
        <nav className="space-y-1.5">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all',
                  isActive
                    ? 'bg-violet-600/20 text-violet-100 border border-violet-500/30 shadow-[0_0_16px_rgba(124,58,237,0.18)]'
                    : 'text-zinc-400 border border-transparent hover:bg-white/[0.04] hover:text-white'
                )}
              >
                <Icon className={cn('h-4 w-4', isActive ? 'text-violet-300' : 'text-zinc-500')} />
                {link.label}
              </Link>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
