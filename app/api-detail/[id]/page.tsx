import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import apisData from '@/data/apis.json'
import type { Api } from '@/types/api'
import AuthBadge from '@/components/AuthBadge'

const CATEGORY_STYLES: Record<string, string> = {
  Weather: 'bg-blue-500/15 text-blue-300 border-blue-500/25',
  Finance: 'bg-green-500/15 text-green-300 border-green-500/25',
  'AI/ML': 'bg-purple-500/15 text-purple-300 border-purple-500/25',
  Sports: 'bg-orange-500/15 text-orange-300 border-orange-500/25',
  Maps: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/25',
  Entertainment: 'bg-pink-500/15 text-pink-300 border-pink-500/25',
  News: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/25',
  Government: 'bg-slate-500/15 text-slate-300 border-slate-500/25',
  Science: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/25',
  Social: 'bg-rose-500/15 text-rose-300 border-rose-500/25',
  'Developer Tools': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
  Food: 'bg-amber-500/15 text-amber-300 border-amber-500/25',
  Health: 'bg-teal-500/15 text-teal-300 border-teal-500/25',
}

const apis = apisData as Api[]

export function generateStaticParams() {
  return apis.map((api) => ({ id: api.id }))
}

export async function generateMetadata({
  params,
}: {
  params: { id: string }
}): Promise<Metadata> {
  const api = apis.find((a) => a.id === params.id)
  if (!api) return { title: 'Not Found — API Directory' }
  return {
    title: `${api.name} — API Directory`,
    description: api.description,
  }
}

export default function ApiDetailPage({ params }: { params: { id: string } }) {
  const api = apis.find((a) => a.id === params.id)
  if (!api) notFound()

  const categoryStyle = CATEGORY_STYLES[api.category] ?? 'bg-gray-500/15 text-gray-300 border-gray-500/25'

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <nav className="border-b border-[#1e1e1e] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-mono text-accent text-lg">{'>'}</span>
            <span className="font-mono font-bold text-white group-hover:text-accent/80 transition-colors">
              api.directory
            </span>
          </Link>
          <span className="text-gray-700">/</span>
          <span className="font-mono text-gray-500 text-sm">{api.id}</span>
        </div>
      </nav>

      <main className="px-6 py-16 max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-300 text-sm mb-10 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to directory
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono border ${categoryStyle}`}
            >
              {api.category}
            </span>
            <AuthBadge auth={api.auth} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3 tracking-tight">{api.name}</h1>
          <p className="text-gray-400 text-base leading-relaxed">{api.description}</p>
        </div>

        {/* Metadata grid */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {[
            {
              label: 'Auth Required',
              value: api.auth,
              valueClass:
                api.auth === 'None'
                  ? 'text-green-400'
                  : api.auth === 'OAuth'
                  ? 'text-red-400'
                  : 'text-yellow-400',
            },
            {
              label: 'CORS Support',
              value: api.cors ? 'Enabled' : 'Not specified',
              valueClass: api.cors ? 'text-green-400' : 'text-gray-500',
            },
            {
              label: 'Free Tier',
              value: api.hasFreeTier ? 'Available' : 'Check docs',
              valueClass: api.hasFreeTier ? 'text-green-400' : 'text-gray-500',
            },
            {
              label: 'Category',
              value: api.category,
              valueClass: 'text-white',
            },
          ].map((item) => (
            <div key={item.label} className="bg-[#111] border border-[#1e1e1e] rounded-xl p-4">
              <div className="text-xs font-mono text-gray-500 mb-1.5">{item.label}</div>
              <div className={`text-sm font-medium ${item.valueClass}`}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a
          href={api.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-accent/10 hover:bg-accent/20 border border-accent/30 hover:border-accent/50 text-accent font-mono px-6 py-3 rounded-xl transition-all duration-200"
        >
          View Documentation
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>
      </main>
    </div>
  )
}
