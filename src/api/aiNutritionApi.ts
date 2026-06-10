import type { NutritionPer100g } from '../types'

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY as string | undefined
const BASE_URL =
  (import.meta.env.VITE_OPENAI_BASE_URL as string | undefined) ??
  'https://api.openai.com/v1'
const MODEL =
  (import.meta.env.VITE_OPENAI_MODEL as string | undefined) ?? 'gpt-4o-mini'

const cache = new Map<string, NutritionPer100g>()

export function isAiNutritionEnabled(): boolean {
  return Boolean(API_KEY?.trim())
}

function round1(n: number): number {
  return Math.round(n * 10) / 10
}

function parseNutritionJson(raw: string): NutritionPer100g | null {
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const kcal = Math.round(Number(parsed.kcal))
    if (!Number.isFinite(kcal) || kcal <= 0) return null
    return {
      kcal,
      protein: round1(Number(parsed.protein) || 0),
      fat: round1(Number(parsed.fat) || 0),
      carbs: round1(Number(parsed.carbs) || 0),
    }
  } catch {
    return null
  }
}

/**
 * 未命中本地/USDA 时，用 AI 估算每 100g 营养（需配置 VITE_OPENAI_API_KEY）
 */
export async function inferFoodNutritionWithAi(
  foodName: string,
): Promise<NutritionPer100g | null> {
  const key = foodName.trim()
  if (!key || !isAiNutritionEnabled()) return null

  const cached = cache.get(key)
  if (cached) return cached

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: [
            '你是中国营养数据助手，参考《中国食物成分表》常见值估算食材营养。',
            '按每 100g 可食部返回保守、合理的数值。',
            '只输出 JSON：{"kcal":number,"protein":number,"fat":number,"carbs":number}',
          ].join('\n'),
        },
        {
          role: 'user',
          content: `食材名称：${key}`,
        },
      ],
    }),
  })

  if (!response.ok) return null

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>
  }
  const content = data.choices?.[0]?.message?.content
  if (!content) return null

  const nutrition = parseNutritionJson(content)
  if (!nutrition) return null

  cache.set(key, nutrition)
  return nutrition
}

/** 测试/调试：清空会话内 AI 营养缓存 */
export function clearAiNutritionCache(): void {
  cache.clear()
}
