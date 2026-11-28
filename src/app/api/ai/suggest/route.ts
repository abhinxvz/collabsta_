import { NextRequest, NextResponse } from 'next/server'

async function generateWithAi(prompt: string): Promise<string> {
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
        temperature: 0.5,
        max_tokens: 1024,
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
      console.error('NVIDIA NIM suggest HTTP', res.status)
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
        max_tokens: 300,
      }),
    })

    if (res.ok) {
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>
      }
      const text = data.choices?.[0]?.message?.content?.trim()
      if (text) return text
    }
  }

  throw new Error('No working AI provider key configured')
}

export async function POST(req: NextRequest) {
  try {
    const { type, input } = await req.json()

    let prompt = ''

    switch (type) {
      case 'bio':
        prompt = `Write a compelling, professional bio for an influencer/content creator based on this info: "${input}". 
        Make it engaging, highlight unique value, and keep it under 150 words. Return only the bio text.`
        break

      case 'service_description':
        prompt = `Write a professional service description for an influencer offering: "${input}". 
        Include what's delivered, the value for brands, and make it compelling. Keep it under 100 words. Return only the description.`
        break

      case 'service_price':
        prompt = `Suggest a fair price range in INR for this influencer service: "${input}". 
        Consider Indian market rates. Return in format: "₹X,XXX - ₹X,XXX" with a brief 1-line explanation.`
        break

      case 'campaign_brief':
        prompt = `Write a clear campaign brief for brands looking for: "${input}". 
        Include objectives, deliverables expected, and key requirements. Keep it under 150 words. Return only the brief.`
        break

      case 'requirements':
        prompt = `Write clear requirements/brief for ordering this influencer service: "${input}". 
        Include what info the creator needs, brand guidelines to share, and timeline expectations. Keep it under 100 words.`
        break

      default:
        return NextResponse.json({ error: 'Invalid suggestion type' }, { status: 400 })
    }

    const suggestion = await generateWithAi(prompt)

    return NextResponse.json({ suggestion })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate suggestion'
    console.error('AI Suggest Error:', err)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
