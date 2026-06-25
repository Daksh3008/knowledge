'use client'

import { useEffect, useState } from 'react'
import KnowledgeGraph from '@/components/knowledge-graph'

export default function GraphPage() {
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    fetch('/data/topics.json').then(r => r.json()).then(setData)
  }, [])

  if (!data) {
    return <div className="flex items-center justify-center h-screen text-slate-400">Loading graph...</div>
  }

  return <KnowledgeGraph data={data} />
}
