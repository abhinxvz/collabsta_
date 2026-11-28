'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { UserRole } from '@/types/database'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { Buildings, CircleNotch, Storefront } from '@phosphor-icons/react'

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('influencer')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })

      if (error) {
        toast.error(error.message)
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single()

      const targetRole = profile?.role || selectedRole
      toast.success('Welcome back!')
      router.push(targetRole === 'influencer' ? '/dashboard/influencer' : '/dashboard/brand')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to sign in right now'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-[calc(100dvh-4.5rem)] items-center justify-center px-4 py-8 sm:py-12 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-aurora-bg opacity-70"
      />

      <div className="relative z-10 w-full max-w-md">
        <div className="bento-card-featured rounded-2xl sm:rounded-3xl p-5 sm:p-9">
          <div className="flex flex-col items-center text-center mb-7">
            <div className="pill-badge mb-4">
              <span className="violet-dot" />
              <span>{selectedRole === 'influencer' ? 'Creator Studio' : 'Brand Workspace'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Welcome back</h1>
            <p className="mt-1.5 text-sm text-zinc-400">
              {selectedRole === 'influencer'
                ? 'Sign in to manage your storefront and client orders'
                : 'Sign in to discover creators and track campaigns'}
            </p>
          </div>

          {/* Creator / Brand Account Mode Toggle */}
          <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-white/[0.08] bg-[#0b0816] p-1.5">
            <button
              type="button"
              onClick={() => setSelectedRole('influencer')}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all ${
                selectedRole === 'influencer'
                  ? 'bg-gradient-to-b from-violet-500 to-violet-700 text-white shadow-[0_0_18px_rgba(124,58,237,0.45)]'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Storefront className="h-4 w-4" weight="duotone" />
              Creator
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole('brand')}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all ${
                selectedRole === 'brand'
                  ? 'bg-gradient-to-b from-violet-500 to-violet-700 text-white shadow-[0_0_18px_rgba(124,58,237,0.45)]'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Buildings className="h-4 w-4" weight="duotone" />
              Brand
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="login-email" className="text-xs font-medium text-zinc-300">
                Email
              </Label>
              <Input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-xl border-white/10 bg-[#12101d] text-white placeholder:text-zinc-500 focus:border-violet-500 focus:ring-violet-500/20"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="login-password" className="text-xs font-medium text-zinc-300">
                Password
              </Label>
              <Input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-xl border-white/10 bg-[#12101d] text-white placeholder:text-zinc-500 focus:border-violet-500 focus:ring-violet-500/20"
                required
              />
            </div>

            <div className="pt-2">
              <ShimmerButton
                type="submit"
                disabled={loading}
                showArrow={false}
                className="w-full [&>span]:w-full [&>span]:py-3"
              >
                {loading ? (
                  <CircleNotch className="h-4 w-4 animate-spin" weight="bold" />
                ) : selectedRole === 'influencer' ? (
                  'Sign In as Creator'
                ) : (
                  'Sign In as Brand'
                )}
              </ShimmerButton>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-zinc-400">
            Don&apos;t have an account?{' '}
            <Link
              href={`/auth/signup?role=${selectedRole}`}
              className="font-medium text-violet-400 hover:text-violet-300"
            >
              Sign up as {selectedRole === 'influencer' ? 'Creator' : 'Brand'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
