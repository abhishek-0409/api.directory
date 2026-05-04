'use client'

import { useState, useMemo } from 'react'
import type { Api } from '@/types/api'
import { filterApis } from '@/lib/filterApis'
import SearchBar from './SearchBar'
import CategoryFilter from './CategoryFilter'
import ApiCard from './ApiCard'
import SubmitModal from './SubmitModal'
import Link from 'next/link'

interface Props {
  apis: Api[]
  categories: string[]
}

export default function HomeClient({ apis, categories }: Props) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [noAuthOnly, setNoAuthOnly] = useState(false)
  const [showSubmit, setShowSubmit] = useState(false)

  const filtered = useMemo(
    () => filterApis(apis, { search, category: selectedCategory, noAuthOnly }),
    [apis, search, selectedCategory, noAuthOnly],
  )

  const noAuthCount = useMemo(() => apis.filter((a) => a.auth === 'None').length, [apis])

  const hasActiveFilters = search || selectedCategory !== 'All' || noAuthOnly

  const clearFilters = () => {
    setSearch('')
    setSelectedCategory('All')
    setNoAuthOnly(false)
  }

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      {/* Navigation */}
      <nav className="sticky top-0 z-30 border-b border-[#1e1e1e] bg-[#0d0d0d]/90 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="font-mono text-accent text-lg select-none">{'>'}</span>
            <span className="font-mono font-bold text-white tracking-tight">api.directory</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/submit"
              className="hidden sm:block text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              Submit API
            </Link>
            <button
              onClick={() => setShowSubmit(true)}
              className="text-sm border border-[#2a2a2a] hover:border-accent/40 text-gray-400 hover:text-white bg-transparent hover:bg-accent/5 px-4 py-1.5 rounded-lg transition-all duration-200 font-mono"
            >
              + Submit
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-16 pb-10 text-center max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent text-xs font-mono px-3 py-1 rounded-full mb-7">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          {apis.length} curated free APIs
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-4 leading-none">
          Discover Free{' '}
          <span className="bg-gradient-to-r from-accent to-[#00cc8e] bg-clip-text text-transparent">
            Public APIs
          </span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          A curated directory of free public APIs for developers. Find, filter, and integrate — no signup required.
        </p>
        <SearchBar value={search} onChange={setSearch} />
      </section>

      {/* Stats bar */}
      <section className="px-6 mb-10 max-w-7xl mx-auto">
        <div className="flex items-center justify-center gap-6 sm:gap-10 text-sm font-mono flex-wrap">
          {[
            { value: apis.length, label: 'Total APIs' },
            { value: categories.length - 1, label: 'Categories' },
            { value: noAuthCount, label: 'No Auth' },
            { value: '100%', label: 'Free' },
          ].map((stat, i, arr) => (
            <div key={stat.label} className="flex items-center gap-6 sm:gap-10">
              <div className="flex items-center gap-2 text-gray-500">
                <span className="text-white font-bold tabular-nums">{stat.value}</span>
                <span>{stat.label}</span>
              </div>
              {i < arr.length - 1 && <div className="w-px h-4 bg-[#2a2a2a]" />}
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 mb-5 max-w-7xl mx-auto space-y-3">
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />
        <div className="flex items-center gap-3">
          <button
            onClick={() => setNoAuthOnly(!noAuthOnly)}
            className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg border transition-all duration-200 font-mono ${
              noAuthOnly
                ? 'bg-green-500/10 border-green-500/30 text-green-400'
                : 'border-[#2a2a2a] text-gray-400 hover:border-[#3a3a3a] hover:text-gray-300'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full transition-colors ${noAuthOnly ? 'bg-green-400' : 'bg-gray-600'}`}
            />
            No Auth Needed
          </button>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors underline underline-offset-2"
            >
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* Result count */}
      <section className="px-6 mb-4 max-w-7xl mx-auto">
        <p className="text-sm text-gray-500 font-mono">
          Showing{' '}
          <span className="text-white font-medium">{filtered.length}</span>
          {' of '}
          <span className="text-white font-medium">{apis.length}</span>{' '}
          APIs
        </p>
      </section>

      {/* Grid */}
      <section className="px-6 pb-20 max-w-7xl mx-auto">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((api) => (
              <ApiCard key={api.id} api={api} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-gray-600">
            <div className="font-mono text-5xl mb-5 text-gray-700">{'{ }'}</div>
            <p className="text-gray-500 mb-1">No APIs match your current filters.</p>
            <button
              onClick={clearFilters}
              className="mt-3 text-accent hover:underline text-sm font-mono"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e1e1e] px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <span className="font-mono">
            <span className="text-accent">{'>'}</span> api.directory
          </span>
          <div className="flex items-center gap-6">
            <Link href="/submit" className="hover:text-gray-400 transition-colors">
              Submit API
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>

      {showSubmit && <SubmitModal onClose={() => setShowSubmit(false)} />}
    </div>
  )
}
