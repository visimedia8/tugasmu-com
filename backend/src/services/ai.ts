import type { Bindings } from '../index'

interface AiOptions {
  model?: 'deepseek/deepseek-chat' | 'deepseek/deepseek-r1'
  temperature?: number
}

async function fetchOpenRouter(
  systemPrompt: string,
  userPrompt: string,
  apiKey: string,
  model: 'deepseek/deepseek-chat' | 'deepseek/deepseek-r1',
  temperature: number
): Promise<{ hasil: string, usage: { prompt_tokens: number, completion_tokens: number }, model: string }> {
  const aiResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://tugasmu.com',
      'X-Title': 'TugasMu',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature,
    }),
    signal: AbortSignal.timeout(25000),
  })

  if (!aiResponse.ok) {
    throw new Error(`AI API Error (${model}): ${aiResponse.status} ${aiResponse.statusText}`)
  }

  const data = await aiResponse.json() as any
  const hasil = data.choices?.[0]?.message?.content || ''
  if (!hasil) {
    throw new Error(`Empty AI response (${model})`)
  }

  return {
    hasil,
    usage: data.usage || { prompt_tokens: 0, completion_tokens: 0 },
    model: data.model || model
  }
}

export async function callOpenRouter(
  systemPrompt: string,
  userPrompt: string,
  env: Bindings,
  options?: AiOptions
): Promise<{ hasil: string, usage: { prompt_tokens: number, completion_tokens: number }, model: string }> {

  const apiKey = env.DEEPSEEK_API_KEY
  if (!apiKey) {
    throw new Error('Missing DEEPSEEK_API_KEY')
  }

  const model = options?.model || 'deepseek/deepseek-chat'
  const temperature = options?.temperature ?? 0.7

  try {
    return await fetchOpenRouter(systemPrompt, userPrompt, apiKey, model, temperature)
  } catch (err) {
    if (model === 'deepseek/deepseek-r1') {
      console.warn('Primary model deepseek-r1 failed, falling back to deepseek-chat:', err)
      return await fetchOpenRouter(systemPrompt, userPrompt, apiKey, 'deepseek/deepseek-chat', temperature)
    }
    throw err
  }
}
