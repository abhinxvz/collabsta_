'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/store/auth'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setLoading } = useAuthStore()

  useEffect(() => {
    let unsubscribe: (() => void) | undefined

    const init = async () => {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      if (!supabaseUrl || supabaseUrl.includes('example.supabase.co')) {
        setUser(null)
        setLoading(false)
        return
      }

      try {
        const supabase = createClient()
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single()

          setUser(profile)
        }

        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange(async (_event, session) => {
          if (session?.user) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single()

            setUser(profile)
          } else {
            setUser(null)
          }
          setLoading(false)
        })

        unsubscribe = () => subscription.unsubscribe()
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    init()

    return () => {
      unsubscribe?.()
    }
  }, [setUser, setLoading])

  return <>{children}</>
}
