'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function LessonsList() {
  const [topics, setTopics] = useState<any[]>([])
  const [nodes, setNodes] = useState<any[]>([])

  useEffect(() => {
    fetch('/data/topics.json').then(r => r.json()).then(data => {
      const topicNames = [...new Set(data.nodes.map((n: any) => n.topic))]
      setTopics(topicNames)
      setNodes(data.nodes)
    })
  }, [])

  if (nodes.length === 0) {
    return <div className="flex items-center justify-center min-h-screen bg-[#0a0a1a] text-slate-400">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-[#0a0a1a] p-8 pt-20">
      <h1 className="text-3xl font-bold text-white mb-8">All Lessons</h1>
      {topics.map(topic => (
        <div key={topic} className="mb-8">
          <h2 className="text-xl font-semibold text-blue-400 mb-3 capitalize">
            { (topic as string).replace(/-/g, ' ') }
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {nodes.filter((n: any) => n.topic === topic).map((node: any) => (
              <Link key={node.id} href={`/lessons/${node.id}`}
                className="block p-4 bg-slate-900 border border-slate-800 rounded-lg hover:border-blue-600 transition">
                <span className="text-white">{node.title}</span>
                {node.description && (
                  <p className="text-slate-400 text-sm mt-1">{node.description}</p>
                )}
              </Link>
            ))}
          </div>
        </div>
      ))}
      <div className="text-center pb-8">
        <Link href="/graph" className="text-blue-400 hover:underline">← Back to 3D Graph</Link>
      </div>
    </div>
  )
}
