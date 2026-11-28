import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

interface ChatContextMessage {
  role: 'user' | 'assistant'
  content: string
}

interface NvidiaChatResponse {
  choices?: Array<{
    message?: {
      content?: string
      reasoning_content?: string
    }
  }>
}

function buildCollabstaFallback(message: string, role: string): string {
  const lower = message.toLowerCase()

  if (lower.includes('price') || lower.includes('pricing') || lower.includes('plan') || lower.includes('cost')) {
    return 'Collabsta offers three plans: Nano/Micro Creators (Free with a 1-month trial up to 100K followers), Established Creators at ₹199/month (verified badge, priority listing, advanced analytics), and Brands at ₹299/month (full directory, AI matching, campaign tracking). You can compare them in the Pricing section or start free anytime.'
  }

  if (lower.includes('escrow') || lower.includes('pay') || lower.includes('safe') || lower.includes('razorpay')) {
    return 'Payments on Collabsta are held securely via Razorpay escrow until creator deliverables are reviewed and approved by the brand, keeping both sides protected.'
  }

  if (lower.includes('find') || lower.includes('creator') || lower.includes('niche') || lower.includes('fashion') || lower.includes('beauty')) {
    return 'Head to /explore to filter creators by niche (#Fashion, #Beauty, #Tech, #Education, #Lifestyle, #Art), city, follower range, and verified status — or sign up as a Brand to use AI Creator Match inside your dashboard.'
  }

  if (lower.includes('brief') || lower.includes('campaign')) {
    return 'A strong Collabsta brief covers: 1) Campaign goal & product hook, 2) Exact deliverables (e.g., 1 Reel + 2 Story frames), 3) Key talking points & CTA link, 4) Usage rights & turnaround timeline. You can also generate a brief template automatically with AI Help on any service order.'
  }

  if (lower.includes('bio') || lower.includes('storefront') || lower.includes('handle')) {
    return 'You can claim your public storefront at collabsta.bio/yourhandle during Creator signup. Include your primary niche, turnaround time, and 2–3 clear packaged services with fixed pricing so brands can book immediately.'
  }

  if (role === 'influencer') {
    return 'I can help you optimize your Collabsta storefront, structure service packages, write crisp creator bios, and set competitive pricing. What are you working on right now?'
  }

  if (role === 'brand') {
    return 'I can help you scope creator campaigns, draft influencer briefs, estimate realistic creator budgets, and pick high-fit niches on Collabsta. Tell me about your upcoming launch!'
  }

  return 'Welcome to Collabsta! I can help you explore creators by niche, launch your collabsta.bio storefront, compare pricing plans, or draft a brand campaign brief. What would you like to do?'
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      message?: unknown
      context?: unknown
      role?: unknown
    }

    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 1500) : ''
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const role =
      body.role === 'influencer' || body.role === 'brand' ? body.role : 'visitor'

    const rawContext = Array.isArray(body.context) ? body.context : []
    const context: ChatContextMessage[] = rawContext
      .filter(
        (item): item is ChatContextMessage =>
          typeof item === 'object' &&
          item !== null &&
          (item as ChatContextMessage).role !== undefined &&
          ['user', 'assistant'].includes((item as ChatContextMessage).role) &&
          typeof (item as ChatContextMessage).content === 'string'
      )
      .slice(-8)
      .map((item) => ({
        role: item.role,
        content: item.content.slice(0, 1200),
      }))

    let userContext = ''
    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        const supabase = await createClient()
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('name, role, username')
            .eq('id', user.id)
            .single()

          if (profile) {
            userContext = `Signed-in user: ${profile.name}, Role: ${profile.role}, Username: @${profile.username}`
          }
        }
      }
    } catch {
      // Public visitors or missing Supabase env should not break AI chat
    }

    const roleDirective =
      role === 'influencer'
        ? 'You are assisting a content creator: help them optimize their collabsta.bio storefront, package services, price Reels/YouTube/Story deliverables competitively, polish their bio/portfolio, and grow brand bookings.'
        : role === 'brand'
        ? 'You are assisting a brand/marketer: help them pick the right creator niches, write sharp campaign briefs, set realistic budgets, verify deliverables, and maximize campaign ROI.'
        : 'You are assisting a visitor exploring Collabsta: explain how Collabsta connects creators and brands cleanly (verified storefronts, instant booking, Razorpay escrow protection, AI creator matching, and plans: Free Nano/Micro trial, ₹199/mo Established Creator, ₹299/mo Brand).'

    const systemPrompt = `You are Collabsta AI powered by NVIDIA Nemotron 3.5 Lightning. ${roleDirective}
Keep answers concise, energetic, practical, and tailored to creator marketing.
${userContext ? `\nContext: ${userContext}` : ''}`

    const messages = [
      { role: 'system' as const, content: systemPrompt },
      ...context,
      { role: 'user' as const, content: message },
    ]

    const nvidiaKey = process.env.NVIDIA_API_KEY?.trim()
    if (nvidiaKey) {
      const baseUrl = (
        process.env.NVIDIA_BASE_URL?.trim() || 'https://integrate.api.nvidia.com/v1'
      ).replace(/\/$/, '')
      const model =
        process.env.NVIDIA_MODEL?.trim() || 'nvidia/nemotron-3.5-lightning-30b-a3b'

      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 30_000)

      try {
        const res = await fetch(`${baseUrl}/chat/completions`, {
          method: 'POST',
          signal: controller.signal,
          headers: {
            Authorization: `Bearer ${nvidiaKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model,
            messages,
            temperature: 0.4,
            top_p: 0.95,
            max_tokens: 900,
            chat_template_kwargs: { enable_thinking: true },
            reasoning_budget: 1024,
            stream: false,
          }),
        })

        if (res.ok) {
          const data = (await res.json()) as NvidiaChatResponse
          const aiResponse = data.choices?.[0]?.message?.content?.trim()
          if (aiResponse) {
            return NextResponse.json({
              response: aiResponse,
              provider: 'nvidia-nemotron',
              model,
            })
          }
        }
      } catch (err) {
        console.error('NVIDIA Nemotron chat error:', err)
      } finally {
        clearTimeout(timer)
      }
    }

    const openRouterKey = process.env.OPENAI_API_KEY?.trim()
    if (openRouterKey && !openRouterKey.startsWith('sk-placeholder')) {
      try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${openRouterKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://collabsta.vercel.app',
            'X-Title': 'Collabsta',
          },
          body: JSON.stringify({
            model: 'openai/gpt-4o-mini',
            messages,
            temperature: 0.7,
            max_tokens: 500,
          }),
        })

        if (response.ok) {
          const data = (await response.json()) as NvidiaChatResponse
          const aiResponse = data.choices?.[0]?.message?.content?.trim()
          if (aiResponse) {
            return NextResponse.json({
              response: aiResponse,
              provider: 'openrouter',
              model: 'openai/gpt-4o-mini',
            })
          }
        }
      } catch (err) {
        console.error('OpenRouter fallback error:', err)
      }
    }

    return NextResponse.json({
      response: buildCollabstaFallback(message, role),
      provider: 'collabsta-assistant',
      model: 'nemotron-ready',
    })
  } catch (err) {
    console.error('AI Chat Error:', err)
    return NextResponse.json({
      response: 'Sorry, I could not process that request right now. Please try again.',
      provider: 'collabsta-assistant',
      model: 'fallback',
    })
  }
}
