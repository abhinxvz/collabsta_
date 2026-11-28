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
}

export function SubscribeButton({
  planType,
  planName,
  price,
  className,
  variant = 'primary',
}: SubscribeButtonProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubscribe = async () => {
    setLoading(true)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        toast.error('Please login to subscribe')
        router.push('/auth/login')
        return
      }

      if (price === 0) {
        const response = await fetch('/api/subscription/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ planType }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Failed to create subscription')
        }

        toast.success('Free trial activated!')
        router.push('/dashboard/influencer')
        return
      }

      const response = await fetch('/api/subscription/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planType }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create order')
      }

      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.async = true
      document.body.appendChild(script)

      script.onload = () => {
        const options = {
          key: data.keyId,
          amount: data.amount,
          currency: data.currency,
          name: 'Collabsta',
          description: `${planName} Subscription`,
          order_id: data.orderId,
          handler: async function (res: RazorpayHandlerResponse) {
            const verifyResponse = await fetch('/api/subscription/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: res.razorpay_payment_id,
                razorpay_order_id: res.razorpay_order_id,
                razorpay_signature: res.razorpay_signature,
                planType,
              }),
            })

            const verifyData = await verifyResponse.json()

            if (verifyResponse.ok) {
              toast.success('Subscription activated!')
              router.push(planType === 'brand' ? '/dashboard/brand' : '/dashboard/influencer')
            } else {
              toast.error(verifyData.error || 'Payment verification failed')
            }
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
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to process subscription'
      console.error('Subscription error:', err)
      toast.error(message)
    } finally {
      setLoading(false)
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
