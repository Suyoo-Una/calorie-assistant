/** 名称归一化：去空格、小写，供精确索引与模糊匹配共用 */
export function normalizeSearchTerm(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, '')
}

/**
 * 禁止单独作为模糊匹配高权重词的短字。
 * 避免输入「螺蛳粉」时因 query.includes('粉') 召回「蟹粉狮子头」等无关项。
 */
export const WEAK_FUZZY_SINGLE_CHAR_TERMS = new Set([
  '粉',
  '面',
  '饭',
  '汤',
  '肉',
  '鱼',
  '鸡',
])

export function isWeakFuzzySingleCharTerm(term: string): boolean {
  const normalized = normalizeSearchTerm(term)
  return (
    normalized.length === 1 &&
    WEAK_FUZZY_SINGLE_CHAR_TERMS.has(normalized)
  )
}

export interface MatchScoreOptions {
  exactScore?: number
  prefixScore?: number
  reversePrefixScore?: number
  containsScore?: number
  reverseContainsScore?: number
}

const DEFAULT_SCORES: Required<MatchScoreOptions> = {
  exactScore: 100,
  prefixScore: 80,
  reversePrefixScore: 75,
  containsScore: 60,
  reverseContainsScore: 50,
}

/**
 * 对单个候选名称计算与 query 的匹配分。
 * 0 表示无匹配。
 */
export function scoreNameMatch(
  query: string,
  candidate: string,
  options?: MatchScoreOptions,
): number {
  if (!query || !candidate) return 0

  const scores = { ...DEFAULT_SCORES, ...options }
  const normalizedQuery = normalizeSearchTerm(query)
  const normalizedCandidate = normalizeSearchTerm(candidate)

  if (normalizedCandidate === normalizedQuery) return scores.exactScore
  if (normalizedCandidate.startsWith(normalizedQuery)) return scores.prefixScore
  if (normalizedQuery.startsWith(normalizedCandidate)) return scores.reversePrefixScore
  if (normalizedCandidate.includes(normalizedQuery)) return scores.containsScore
  if (normalizedQuery.includes(normalizedCandidate)) {
    if (isWeakFuzzySingleCharTerm(normalizedCandidate)) return 0
    return scores.reverseContainsScore
  }
  return 0
}

/** 对主名 + 别名列表取最高分 */
export function scoreItemNames(
  query: string,
  name: string,
  aliases: string[] | undefined,
  options?: MatchScoreOptions,
): { score: number; matchedTerm: string } {
  const terms = [name, ...(aliases ?? [])]
  let bestScore = 0
  let matchedTerm = name

  for (const term of terms) {
    const score = scoreNameMatch(query, term, options)
    if (score > bestScore) {
      bestScore = score
      matchedTerm = term
    }
  }

  return { score: bestScore, matchedTerm }
}
