'use client'

import { useEffect, useState } from 'react'
import KnowledgeGraph from '@/components/knowledge-graph'
import AIGuide from '@/components/ai-guide'
import { useRouter } from 'next/navigation'

export default function ExplorePage() {
  const router = useRouter()
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    fetch('/data/topics.json').then(r => r.json()).then(setData)
  }, [])

  return (
    <div className="relative">
      {data && <KnowledgeGraph data={data} />}
      <AIGuide onNavigate={(path) => router.push(path)} />

      <button
        onClick={() => router.push('/')}
        className="fixed top-4 left-4 px-3 py-1.5 bg-slate-800 border border-slate-700 text-white text-sm rounded-lg hover:bg-slate-700 transition z-50"
      >
        ← Home
      </button>
    </div>
  )
}
