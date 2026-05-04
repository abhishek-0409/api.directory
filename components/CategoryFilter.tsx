'use client'

interface Props {
  categories: string[]
  selected: string
  onChange: (category: string) => void
}

export default function CategoryFilter({ categories, selected, onChange }: Props) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}
    >
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`flex-shrink-0 text-xs font-mono px-3 py-1.5 rounded-lg border transition-all duration-200 ${
            selected === category
              ? 'bg-accent/10 border-accent/40 text-accent'
              : 'bg-transparent border-[#2a2a2a] text-gray-400 hover:border-[#3a3a3a] hover:text-gray-300'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
