import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

interface CreatorServiceSummary {
  title: string
  price: number
  description: string | null
}

interface CreatorMatchItem {
  id: string
  score: number
  reason: string
}

async function runCompletion(prompt: string): Promise<string> {
  const nvidiaKey = process.env.NVIDIA_API_KEY?.trim()
  if (nvidiaKey) {
    const baseUrl = (
      process.env.NVIDIA_BASE_URL?.trim() || 'https://integrate.api.nvidia.com/v1'
    ).replace(/\/$/, '')
    const model =
      process.env.NVIDIA_MODEL?.trim() || 'nvidia/nemotron-3.5-lightning-30b-a3b'

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${nvidiaKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.4,
        max_tokens: 1500,
        chat_template_kwargs: { enable_thinking: false },
        stream: false,
      }),
    })

    if (res.ok) {
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>
      }
      const text = data.choices?.[0]?.message?.content?.trim()
      if (text) return text
    } else {
      console.error('NVIDIA NIM match HTTP', res.status)
    }
  }

  const openAiKey = process.env.OPENAI_API_KEY?.trim()
  if (openAiKey && !openAiKey.startsWith('sk-placeholder')) {
    const isOpenRouter = openAiKey.startsWith('sk-or-')
    const endpoint = isOpenRouter
      ? 'https://openrouter.ai/api/v1/chat/completions'
      : 'https://api.openai.com/v1/chat/completions'
    const model = isOpenRouter ? 'openai/gpt-4o-mini' : 'gpt-4o-mini'

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${openAiKey}`,
        'Content-Type': 'application/json',
        ...(isOpenRouter
          ? { 'HTTP-Referer': 'https://collabsta.vercel.app', 'X-Title': 'Collabsta' }
          : {}),
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      }),
    })

    if (res.ok) {
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>
      }
      return data.choices?.[0]?.message?.content?.trim() || '[]'
    }
  }

  throw new Error('No working AI provider key configured')
}

export async function POST(req: NextRequest) {
  try {
    const { brandDescription, targetAudience, campaignType, budget } = await req.json()
    const supabase = await createClient()

    const { data: creators } = await supabase
      .from('profiles')
      .select('*, influencer_details(*), services(*)')
      .eq('role', 'influencer')

    if (!creators || creators.length === 0) {
      return NextResponse.json({ matches: [], message: 'No creators found' })
    }

    const creatorSummaries = creators.map((c) => ({
      id: c.id,
      name: c.name,
      username: c.username,
      bio: c.bio,
      niche: c.influencer_details?.[0]?.niche,
      followers: c.influencer_details?.[0]?.followers_count,
      rating: c.influencer_details?.[0]?.rating_avg,
      services: (c.services as CreatorServiceSummary[] | undefined)?.map((s) => ({
        title: s.title,
        price: s.price,
        description: s.description,
      })),
      location: `${c.city || ''} ${c.country || ''}`.trim(),
    }))

    const prompt = `You are an AI matchmaker for an influencer marketing platform. 

Brand Requirements:
- Description: ${brandDescription}
- Target Audience: ${targetAudience}
- Campaign Type: ${campaignType}
- Budget: ${budget}

Available Creators:
${JSON.stringify(creatorSummaries, null, 2)}

Analyze the brand requirements and rank the top 5 most suitable creators. For each match, provide:
1. Creator ID
2. Match score (0-100)
3. Brief reason why they're a good fit (2-3 sentences)

Return ONLY a JSON array in this exact format:
[
  {"id": "creator-id", "score": 85, "reason": "Why they match..."}
]`

    const responseText = await runCompletion(prompt)

    let matches: CreatorMatchItem[] = []
    try {
      const jsonMatch = responseText.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        matches = JSON.parse(jsonMatch[0]) as CreatorMatchItem[]
      }
    } catch (e) {
      console.error('Failed to parse AI response:', e)
    }

    const enrichedMatches = matches
      .map((match) => {
        const creator = creators.find((c) => c.id === match.id)
        return {
          ...match,
          creator: creator
            ? {
                id: creator.id,
                name: creator.name,
                username: creator.username,
                bio: creator.bio,
                avatar_url: creator.avatar_url,
                niche: creator.influencer_details?.[0]?.niche,
                followers_count: creator.influencer_details?.[0]?.followers_count,
                rating_avg: creator.influencer_details?.[0]?.rating_avg,
              }
            : null,
        }
      })
      .filter((m) => m.creator)

    return NextResponse.json({ matches: enrichedMatches })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to match creators'
    console.error('AI Match Error:', err)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
