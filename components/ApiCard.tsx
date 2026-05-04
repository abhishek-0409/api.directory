import Link from 'next/link'
import type { Api } from '@/types/api'
import AuthBadge from './AuthBadge'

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

const DEFAULT_STYLE = 'bg-gray-500/15 text-gray-300 border-gray-500/25'

interface Props {
  api: Api
}

export default function ApiCard({ api }: Props) {
  const categoryStyle = CATEGORY_STYLES[api.category] ?? DEFAULT_STYLE

  return (
    <div className="group relative bg-[#111] border border-[#1e1e1e] rounded-xl p-5 flex flex-col gap-3 transition-all duration-200 hover:bg-[#141414] hover:border-[#2a2a2a] hover:shadow-glow">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-mono border ${categoryStyle}`}
        >
          {api.category}
        </span>
        {api.cors && (
          <span className="text-[10px] text-gray-600 font-mono" title="CORS enabled">
            CORS
          </span>
        )}
      </div>

      {/* Name + description */}
      <div className="flex-1 min-h-0">
        <h3 className="font-bold text-white text-base mb-1.5 group-hover:text-accent transition-colors duration-200 leading-tight">
          {api.name}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">{api.description}</p>
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between pt-2 border-t border-[#1e1e1e]">
        <AuthBadge auth={api.auth} />
        <div className="flex items-center gap-1.5">
          <Link
            href={`/api-detail/${api.id}`}
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors px-2 py-1 rounded-md hover:bg-white/5"
          >
            Details
          </Link>
          <a
            href={api.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:text-white bg-accent/10 hover:bg-accent/20 border border-accent/20 hover:border-accent/40 px-3 py-1.5 rounded-md transition-all duration-200"
          >
            Docs
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
