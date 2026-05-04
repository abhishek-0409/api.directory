'use client'

import { useState } from 'react'
import Link from 'next/link'

const CATEGORIES = [
  'AI/ML',
  'Developer Tools',
  'Entertainment',
  'Finance',
  'Food',
  'Government',
  'Health',
  'Maps',
  'News',
  'Science',
  'Social',
  'Sports',
  'Weather',
  'Other',
]

const AUTH_TYPES = ['None', 'API Key', 'OAuth']

interface FormState {
  name: string
  url: string
  category: string
  auth: string
  description: string
}

export default function SubmitPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState<FormState>({
    name: '',
    url: '',
    category: '',
    auth: '',
    description: '',
  })

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[API Directory] New submission:', form)
    setSubmitted(true)
  }

  const inputCls =
    'w-full bg-[#111] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all'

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
          <span className="font-mono text-gray-500 text-sm">submit</span>
        </div>
      </nav>

      <main className="px-6 py-16 max-w-lg mx-auto">
        {submitted ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-8 h-8 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="font-bold text-white text-2xl mb-3">Submission received!</h1>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
              Thanks for contributing to the directory. We&apos;ll review your submission and add it shortly.
            </p>
            <Link
              href="/"
              className="inline-block mt-8 text-accent hover:underline font-mono text-sm"
            >
              ← Back to directory
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-300 text-sm mb-6 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to directory
              </Link>
              <h1 className="font-bold text-white text-3xl mb-2 tracking-tight">Submit an API</h1>
              <p className="text-gray-500 text-sm">
                Know a great free API? Help the developer community discover it.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2">API Name *</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="e.g. OpenWeatherMap"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2">
                  Documentation URL *
                </label>
                <input
                  required
                  type="url"
                  value={form.url}
                  onChange={update('url')}
                  placeholder="https://docs.example.com"
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2">Category *</label>
                  <select
                    required
                    value={form.category}
                    onChange={update('category')}
                    className={`${inputCls} appearance-none cursor-pointer`}
                  >
                    <option value="">Select…</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2">Auth Type *</label>
                  <select
                    required
                    value={form.auth}
                    onChange={update('auth')}
                    className={`${inputCls} appearance-none cursor-pointer`}
                  >
                    <option value="">Select…</option>
                    {AUTH_TYPES.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2">Description *</label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={update('description')}
                  placeholder="What does this API do? What makes it useful?"
                  className={`${inputCls} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent/10 hover:bg-accent/20 border border-accent/30 hover:border-accent/50 text-accent font-mono text-sm py-3.5 rounded-xl transition-all duration-200"
              >
                Submit API →
              </button>
            </form>
          </>
        )}
      </main>
    </div>
  )
}
