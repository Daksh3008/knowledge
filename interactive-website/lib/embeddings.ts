import topicsData from '@/public/data/topics.json'

export interface SearchResult {
  id: string
  title: string
  description: string
  path: string
  score: number
}

function tokenize(text: string): Map<string, number> {
  const tokens = text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean)
  const freq = new Map<string, number>()
  for (const t of tokens) freq.set(t, (freq.get(t) || 0) + 1)
  return freq
}

function cosineSimilarity(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0, normA = 0, normB = 0
  for (const [key, val] of a) {
    normA += val * val
    const bVal = b.get(key) || 0
    dot += val * bVal
  }
  for (const val of b.values()) normB += val * val
  if (normA === 0 || normB === 0) return 0
  return dot / (Math.sqrt(normA) * Math.sqrt(normB))
}

export function searchTopics(query: string, topK: number = 5): SearchResult[] {
  const queryTokens = tokenize(query)
  const topics = topicsData as { nodes: any[] }

  const scored = topics.nodes.map((node: any) => ({
    ...node,
    score: cosineSimilarity(queryTokens, tokenize(node.title + ' ' + (node.description || '')))
  }))

  return scored.sort((a: any, b: any) => b.score - a.score).slice(0, topK)
}
