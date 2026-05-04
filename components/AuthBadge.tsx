import type { AuthType } from '@/types/api'

interface Props {
  auth: AuthType
}

const AUTH_CONFIG: Record<
  AuthType,
  { dot: string; text: string; bg: string; border: string; label: string }
> = {
  None: {
    dot: 'bg-green-400',
    text: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    label: 'None',
  },
  'API Key': {
    dot: 'bg-yellow-400',
    text: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    label: 'API Key',
  },
  OAuth: {
    dot: 'bg-red-400',
    text: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
    label: 'OAuth',
  },
}

export default function AuthBadge({ auth }: Props) {
  const cfg = AUTH_CONFIG[auth]

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 rounded-md border ${cfg.bg} ${cfg.border} ${cfg.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  )
}
