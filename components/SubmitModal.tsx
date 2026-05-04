'use client'

import { useState, useRef, useEffect } from 'react'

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

interface Props {
  onClose: () => void
}

export default function SubmitModal({ onClose }: Props) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState<FormState>({
    name: '',
    url: '',
    category: '',
    auth: '',
    description: '',
  })

  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose()
  }

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[API Directory] New submission:', form)
    setSubmitted(true)
  }

  const inputCls =
    'w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent/50 transition-colors'

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div className="bg-[#111] border border-[#2a2a2a] rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {submitted ? (
          <div className="text-center py-10">
            <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="font-bold text-white text-lg mb-2">Thanks for submitting!</h2>
            <p className="text-gray-400 text-sm">We&apos;ll review it and add it to the directory soon.</p>
            <button onClick={onClose} className="mt-6 text-accent hover:underline text-sm font-mono">
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-bold text-white text-lg mb-1">Submit an API</h2>
            <p className="text-gray-500 text-sm mb-6">Know a great free API? Help the community discover it.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1.5">API Name *</label>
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
                <label className="block text-xs font-mono text-gray-400 mb-1.5">Documentation URL *</label>
                <input
                  required
                  type="url"
                  value={form.url}
                  onChange={update('url')}
                  placeholder="https://..."
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1.5">Category *</label>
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
                  <label className="block text-xs font-mono text-gray-400 mb-1.5">Auth Type *</label>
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
                <label className="block text-xs font-mono text-gray-400 mb-1.5">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={update('description')}
                  placeholder="What does this API do? What makes it useful?"
                  className={`${inputCls} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent/10 hover:bg-accent/20 border border-accent/30 hover:border-accent/50 text-accent font-mono text-sm py-2.5 rounded-lg transition-all duration-200 mt-1"
              >
                Submit API →
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
