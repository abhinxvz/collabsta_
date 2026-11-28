'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { UserRole } from '@/types/database'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { CircleNotch, Storefront, Buildings, ArrowLeft, ArrowRight } from '@phosphor-icons/react'

export default function SignupPage() {
  const [step, setStep] = useState<'role' | 'details'>('role')
  const [role, setRole] = useState<UserRole | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const paramRole = new URLSearchParams(window.location.search).get('role')
      if (paramRole === 'influencer' || paramRole === 'brand') {
        setRole(paramRole)
        setStep('details')
      }
    }
  }, [])

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!role) return
    setLoading(true)

    try {
      const supabase = createClient()

      const { data: existing } = await supabase
        .from('profiles')
        .select('username')
        .eq('username', username.toLowerCase())
        .single()

      if (existing) {
        toast.error('Username already taken')
        return
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { role, name, username: username.toLowerCase() },
        },
      })

      if (error) {
        toast.error(error.message)
        return
      }

      if (!data.user) {
        toast.error('Failed to create account')
        return
      }

      const { error: profileError } = await supabase.rpc('create_profile_for_user', {
        user_id: data.user.id,
        user_role: role,
        user_username: username.toLowerCase(),
        user_name: name,
      })

      if (profileError && profileError.message) {
        toast.error(`Profile error: ${profileError.message}`)
        return
      }

      toast.success('Account created!')
      router.push(role === 'influencer' ? '/onboarding/influencer' : '/onboarding/brand')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong'
      console.error('Signup error:', err)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  if (step === 'role') {
    return (
      <div className="relative flex min-h-[calc(100dvh-4.5rem)] items-center justify-center px-4 py-8 sm:py-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.18)_0%,transparent_65%)]"
        />

        <div className="relative z-10 w-full max-w-md">
          <div className="bento-card-featured rounded-2xl sm:rounded-3xl p-5 sm:p-9">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="pill-badge mb-4">
                <span className="violet-dot" />
                <span>Join Collabsta</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Choose your workspace</h1>
              <p className="mt-1.5 text-sm text-zinc-400">Select how you want to collaborate on Collabsta</p>
            </div>

            <div className="space-y-3.5">
              <button
                type="button"
                onClick={() => {
                  setRole('influencer')
                  setStep('details')
                }}
                className="group w-full rounded-2xl border border-white/10 bg-[#12101d] p-5 text-left hover:border-violet-400/50 hover:bg-violet-500/10 transition-all"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 group-hover:bg-violet-500/25 transition-colors">
                      <Storefront className="h-6 w-6 text-violet-300" weight="duotone" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-white">I&apos;m a Creator</h2>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                        Offer services, showcase portfolio, get paid
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-violet-300 shrink-0" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setRole('brand')
                  setStep('details')
                }}
                className="group w-full rounded-2xl border border-white/10 bg-[#12101d] p-5 text-left hover:border-violet-400/50 hover:bg-violet-500/10 transition-all"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 group-hover:bg-violet-500/25 transition-colors">
                      <Buildings className="h-6 w-6 text-violet-300" weight="duotone" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-white">I&apos;m a Brand</h2>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                        Find creators, book services, scale campaigns
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-violet-300 shrink-0" />
                </div>
              </button>
            </div>

            <p className="mt-6 text-center text-sm text-zinc-400">
              Already have an account?{' '}
              <Link href="/auth/login" className="font-medium text-violet-400 hover:text-violet-300">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex min-h-[calc(100dvh-4.5rem)] items-center justify-center px-4 py-8 sm:py-12 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.18)_0%,transparent_65%)]"
      />

      <div className="relative z-10 w-full max-w-md">
        <div className="bento-card-featured rounded-2xl sm:rounded-3xl p-5 sm:p-9">
          <div className="flex flex-col items-center text-center mb-7">
            <div className="pill-badge mb-4">
              <span className="violet-dot" />
              <span>{role === 'influencer' ? 'Creator Account' : 'Brand Account'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Create your account</h1>
            <p className="mt-1.5 text-sm text-zinc-400">
              Signing up as {role === 'influencer' ? 'a Creator' : 'a Brand'}
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="signup-name" className="text-xs font-medium text-zinc-300">
                Full Name
              </Label>
              <Input
                id="signup-name"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 rounded-xl border-white/10 bg-[#12101d] text-white placeholder:text-zinc-500 focus:border-violet-500"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="signup-username" className="text-xs font-medium text-zinc-300">
                Username
              </Label>
              <Input
                id="signup-username"
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                className="h-11 rounded-xl border-white/10 bg-[#12101d] text-white placeholder:text-zinc-500 focus:border-violet-500"
                required
              />
              <p className="text-xs text-violet-300/80">collabsta.bio/{username || 'username'}</p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="signup-email" className="text-xs font-medium text-zinc-300">
                Email
              </Label>
              <Input
                id="signup-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-xl border-white/10 bg-[#12101d] text-white placeholder:text-zinc-500 focus:border-violet-500"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="signup-password" className="text-xs font-medium text-zinc-300">
                Password
              </Label>
              <Input
                id="signup-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-xl border-white/10 bg-[#12101d] text-white placeholder:text-zinc-500 focus:border-violet-500"
                minLength={6}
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
                {loading ? <CircleNotch className="h-4 w-4 animate-spin" weight="bold" /> : 'Create Account'}
              </ShimmerButton>
            </div>
          </form>

          <button
            type="button"
            onClick={() => setStep('role')}
            className="mt-5 flex w-full items-center justify-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" weight="bold" /> Choose different role
          </button>
        </div>
      </div>
    </div>
  )
}
