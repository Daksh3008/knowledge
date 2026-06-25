'use client'

import dynamic from 'next/dynamic'

const BabylonViewer = dynamic(() => import('./babylon-viewer'), { ssr: false })

const LESSON_3D_MAP: Record<string, string> = {
  'foundations/01-the-neuron': 'neuron',
  'foundations/02-from-neuron-to-network': 'neuron',
  'modern-architecture/03-the-transformer': 'transformer',
  'modern-architecture/07-attention-variants': 'transformer',
}

export default function LessonViewer({ html, title, lessonId }: { html: string; title: string; lessonId: string }) {
  const sceneType = LESSON_3D_MAP[lessonId] || null

  return (
    <div className="flex h-screen bg-[#0a0a1a]">
      <div className="w-1/2 overflow-y-auto p-8 border-r border-slate-800">
        <div className="max-w-2xl mx-auto prose prose-invert prose-headings:text-white prose-a:text-blue-400 prose-strong:text-slate-200"
          dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <div className="w-1/2 relative">
        {sceneType ? (
          <BabylonViewer sceneType={sceneType} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-500">
            <p>No 3D visualization for this lesson</p>
          </div>
        )}
      </div>
    </div>
  )
}
