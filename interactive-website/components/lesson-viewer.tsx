'use client'

import { useState } from 'react'
import { Canvas } from '@react-three/fiber'

export default function LessonViewer({ html, title, lessonId }: { html: string; title: string; lessonId: string }) {
  return (
    <div className="flex h-screen bg-[#0a0a1a]">
      <div className="w-1/2 overflow-y-auto p-8 border-r border-slate-800">
        <div className="max-w-2xl mx-auto prose prose-invert prose-headings:text-white prose-a:text-blue-400 prose-strong:text-slate-200"
          dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <div className="w-1/2 relative">
        <div className="canvas-container" style={{ position: 'relative', width: '100%', height: '100%' }}>
          <Canvas camera={{ position: [0, 0, 30], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <mesh rotation={[0.5, 0.5, 0]}>
              <boxGeometry args={[8, 8, 8]} />
              <meshStandardMaterial color="#2563eb" wireframe />
            </mesh>
          </Canvas>
        </div>
      </div>
    </div>
  )
}
