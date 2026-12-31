'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

interface RazorpayHandlerResponse {
  razorpay_payment_id: string
  razorpay_order_id: string
  razorpay_signature: string
}

interface RazorpayInstance {
  open: () => void
}

interface RazorpayConstructor {
  new (options: Record<string, unknown>): RazorpayInstance
}

declare global {
  interface Window {
    Razorpay: RazorpayConstructor
  }
}

interface SubscribeButtonProps {
  planType: string
  planName: string
  price: number
  className?: string
  variant?: 'primary' | 'secondary'
  redirectTo?: string
}

export function SubscribeButton({
  planType,
  planName,
  price,
  className,
  variant = 'primary',
  redirectTo,
}: SubscribeButtonProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const loadRazorpay = () => {
    if (typeof window.Razorpay !== 'undefined') {
      return Promise.resolve()
    }

    return new Promise<void>((resolve, reject) => {
      const scriptUrl = 'https://checkout.razorpay.com/v1/checkout.js'
      const existingScript = document.querySelector<HTMLScriptElement>(
        `script[src="${scriptUrl}"]`
      )

      if (existingScript) {
        if (existingScript.dataset.loadState === 'error') {
          existingScript.remove()
        } else {
          existingScript.addEventListener('load', () => resolve(), { once: true })
          existingScript.addEventListener(
            'error',
            () => {
              existingScript.dataset.loadState = 'error'
              reject(new Error('Failed to load Razorpay checkout'))
            },
            { once: true }
          )
          return
        }
      }

      const script = document.createElement('script')
      script.src = scriptUrl
      script.async = true
      script.onload = () => {
        script.dataset.loadState = 'loaded'
        resolve()
      }
      script.onerror = () => {
        script.dataset.loadState = 'error'
        reject(new Error('Failed to load Razorpay checkout'))
      }
      document.body.appendChild(script)
    })
  }

  const handleSubscribe = async () => {
    setLoading(true)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        setLoading(false)
        toast.error('Please login to subscribe')
        router.push('/auth/login')
        return
      }

      const subscriptionResponse = await fetch('/api/subscription/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planType }),
      })

      const subscriptionData = await subscriptionResponse.json()

      if (!subscriptionResponse.ok) {
        throw new Error(
          subscriptionData.error ||
            (price === 0 ? 'Failed to create subscription' : 'Failed to create order')
        )
      }

      if (price === 0) {
        setLoading(false)
        toast.success('Free trial activated!')
        router.push(redirectTo || '/dashboard/influencer')
        return
      }

      await loadRazorpay()

      const options = {
        key: subscriptionData.keyId,
        amount: subscriptionData.amount,
        currency: subscriptionData.currency,
        name: 'Collabsta',
        description: `${planName} Subscription`,
        order_id: subscriptionData.orderId,
        handler: async function (paymentResult: RazorpayHandlerResponse) {
          try {
            const verificationResponse = await fetch('/api/subscription/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: paymentResult.razorpay_payment_id,
                razorpay_order_id: paymentResult.razorpay_order_id,
                razorpay_signature: paymentResult.razorpay_signature,
                planType,
              }),
            })

            const verificationData = await verificationResponse.json()

            if (verificationResponse.ok) {
              toast.success('Subscription activated!')
              router.push(redirectTo || (planType === 'brand' ? '/dashboard/brand' : '/dashboard/influencer'))
            } else {
              toast.error(verificationData.error || 'Payment verification failed')
            }
          } catch (err) {
            const message = err instanceof Error ? err.message : 'Payment verification failed'
            toast.error(message)
          } finally {
            setLoading(false)
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
        prefill: {
          email: user.email,
        },
        theme: {
          color: '#7c3aed',
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (err) {
      setLoading(false)
      const message = err instanceof Error ? err.message : 'Failed to process subscription'
      toast.error(message)
    }
  }

  return (
    <ShimmerButton
      onClick={handleSubscribe}
      disabled={loading}
      className={className}
      variant={variant}
      showArrow={false}
    >
      {loading ? 'Processing...' : 'Get Started'}
    </ShimmerButton>
  )
}
