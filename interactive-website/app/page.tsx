import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a1a] text-center p-8">
      <h1 className="text-5xl font-bold text-white mb-4">AI Foundations</h1>
      <p className="text-lg text-slate-300 max-w-xl mb-8">
        95 lessons from neuron to alignment, visualized in 3D
      </p>
      <div className="flex gap-4">
        <Link href="/graph" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Explore Knowledge Graph
        </Link>
        <Link href="/lessons" className="px-6 py-3 border border-slate-500 text-slate-200 rounded-lg hover:bg-slate-800 transition">
          Browse Lessons
        </Link>
      </div>
    </main>
  )
}
