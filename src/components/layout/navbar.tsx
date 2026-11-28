'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
} from '@/components/ui/resizable-navbar'
import { useAuthStore } from '@/store/auth'
import { createClient } from '@/lib/supabase/client'
import { SignOut, User, SquaresFour, CaretDown } from '@phosphor-icons/react'

const navItems: { name: string; link: string }[] = [
  { name: 'About', link: '/#about' },
  { name: 'Categories', link: '/#categories' },
  { name: 'Platform', link: '/#platform' },
  { name: 'Explore', link: '/explore' },
  { name: 'Pricing', link: '/#pricing' },
  { name: 'Contact', link: '/#contact' },
]

export function NavbarComponent() {
  const { user } = useAuthStore()
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    setIsMobileMenuOpen(false)
    router.push('/')
    router.refresh()
  }

  return (
    <Navbar>
      {/* Desktop Navigation */}
      <NavBody>
        <Link href="/" className="relative z-20 flex items-center gap-2">
          <img src="/collabsta24.png" alt="Collabsta" className="h-6 w-6 rounded-full object-cover" />
          <span className="font-display font-semibold text-sm tracking-tight text-white">Collabsta</span>
        </Link>

        <NavItems items={navItems} />

        <div className="relative z-20 flex items-center gap-2.5">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-8 rounded-full border border-white/10 bg-white/[0.04] pl-1.5 pr-2.5 hover:bg-white/[0.08]"
                >
                  <Avatar className="h-5 w-5 border border-violet-400/40 mr-2">
                    <AvatarImage src={user.avatar_url || ''} alt={user.name} />
                    <AvatarFallback className="bg-violet-500/25 text-violet-200 text-[10px]">
                      {user.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs font-medium text-zinc-200 max-w-[100px] truncate">
                    {user.name?.split(' ')[0] || user.username}
                  </span>
                  <CaretDown className="ml-1.5 h-3 w-3 text-zinc-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-[#0d0a18] border-white/10" align="end">
                <div className="px-2.5 py-2">
                  <p className="text-sm font-medium text-white truncate">{user.name}</p>
                  <p className="text-xs text-zinc-400 truncate">@{user.username}</p>
                </div>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem asChild className="text-zinc-200 focus:bg-violet-500/15 focus:text-white">
                  <Link href={`/dashboard/${user.role}`} className="cursor-pointer">
                    <SquaresFour className="mr-2 h-4 w-4 text-violet-400" weight="duotone" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                {user.role === 'influencer' && (
                  <DropdownMenuItem asChild className="text-zinc-200 focus:bg-violet-500/15 focus:text-white">
                    <Link href={`/${user.username}`} className="cursor-pointer">
                      <User className="mr-2 h-4 w-4 text-violet-400" weight="duotone" />
                      My Storefront
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="cursor-pointer text-red-400 focus:bg-red-500/10 focus:text-red-300"
                >
                  <SignOut className="mr-2 h-4 w-4" weight="duotone" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/auth/login"
                className="px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white hover:border-violet-400/40 hover:bg-white/[0.08] transition-all"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                Get Started
              </Link>
            </div>
          )}
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
            <img src="/collabsta24.png" alt="Collabsta" className="h-6 w-6 rounded-full object-cover" />
            <span className="font-display font-semibold text-sm tracking-tight text-white">Collabsta</span>
          </Link>
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
          <div className="flex w-full flex-col gap-1">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/[0.05] hover:text-white transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="mt-2 flex w-full flex-col gap-2 border-t border-white/10 pt-3">
            {user ? (
              <>
                <div className="flex items-center gap-2.5 px-3 py-1.5">
                  <Avatar className="h-7 w-7 border border-violet-400/40">
                    <AvatarImage src={user.avatar_url || ''} alt={user.name} />
                    <AvatarFallback className="bg-violet-500/25 text-violet-200 text-xs">
                      {user.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                    <p className="text-[11px] text-zinc-400 truncate">@{user.username}</p>
                  </div>
                </div>
                <Link
                  href={`/dashboard/${user.role}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.05]"
                >
                  <SquaresFour className="h-4 w-4 text-violet-400" weight="duotone" />
                  Dashboard
                </Link>
                {user.role === 'influencer' && (
                  <Link
                    href={`/${user.username}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.05]"
                  >
                    <User className="h-4 w-4 text-violet-400" weight="duotone" />
                    My Storefront
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-400 hover:bg-red-500/10"
                >
                  <SignOut className="h-4 w-4" weight="duotone" />
                  Sign out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/auth/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] py-2.5 text-center text-sm font-medium text-zinc-200 hover:text-white"
                >
                  Login
                </Link>
                <Link
                  href="/auth/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-full bg-gradient-to-b from-[#8b5cf6] to-[#6d28d9] py-2.5 text-center text-sm font-semibold text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  )
}

export { NavbarComponent as Navbar }
