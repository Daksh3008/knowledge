'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavBar() {
  const pathname = usePathname()
  if (pathname === '/') return null

  const links = [
    { href: '/graph', label: 'Graph' },
    { href: '/lessons', label: 'Lessons' },
    { href: '/explore', label: 'Explore' },
  ]

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex gap-1 bg-slate-900/80 backdrop-blur border border-slate-700 rounded-full px-2 py-1">
      <Link href="/" className="px-3 py-1.5 text-xs text-slate-400 hover:text-white rounded-full transition">Home</Link>
      {links.map(link => (
        <Link
          key={link.href}
          href={link.href}
          className={`px-4 py-1.5 text-sm rounded-full transition ${
            pathname.startsWith(link.href)
              ? 'bg-blue-600 text-white'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
