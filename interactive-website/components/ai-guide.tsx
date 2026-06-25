'use client'

import { useState } from 'react'
import { searchTopics, SearchResult } from '@/lib/embeddings'

export default function AIGuide({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [searched, setSearched] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    const res = searchTopics(query)
    setResults(res)
    setSearched(true)
  }

  return (
    <div className="fixed right-4 top-20 w-80 bg-slate-900/95 backdrop-blur border border-slate-700 rounded-xl p-4 shadow-2xl z-50">
      <h3 className="text-white font-semibold mb-3 text-sm">AI Guide</h3>
      <form onSubmit={handleSearch} className="mb-3">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Ask anything about AI..."
          className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-400 focus:outline-none focus:border-blue-500"
        />
      </form>

      {searched && (
        <div className="space-y-2">
          <p className="text-xs text-slate-400">Related lessons:</p>
          {results.map(r => (
            <button
              key={r.id}
              onClick={() => onNavigate?.(r.path)}
              className="w-full text-left p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition"
            >
              <p className="text-white text-sm font-medium">{r.title}</p>
              <p className="text-slate-400 text-xs mt-0.5">{r.description}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
