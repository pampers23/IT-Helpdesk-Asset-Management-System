import { RefreshCw, UserCheck, UserMinus } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type StatusStyle = {
  badge: string
  dot: string
  accent: string
  glow: string
}

export const statusStyles: Record<string, StatusStyle> = {
  AVAILABLE: {
    badge: 'bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:text-emerald-300 dark:ring-emerald-400/25',
    dot: 'bg-emerald-500',
    accent: 'from-emerald-500 via-emerald-400/40 to-transparent',
    glow: 'bg-emerald-500/20',
  },
  ASSIGNED: {
    badge: 'bg-sky-500/10 text-sky-700 ring-sky-600/20 dark:text-sky-300 dark:ring-sky-400/25',
    dot: 'bg-sky-500',
    accent: 'from-sky-500 via-sky-400/40 to-transparent',
    glow: 'bg-sky-500/20',
  },
  MAINTENANCE: {
    badge: 'bg-amber-500/10 text-amber-700 ring-amber-600/25 dark:text-amber-300 dark:ring-amber-400/25',
    dot: 'bg-amber-500',
    accent: 'from-amber-500 via-amber-400/40 to-transparent',
    glow: 'bg-amber-500/20',
  },
  RETIRED: {
    badge: 'bg-zinc-500/10 text-zinc-600 ring-zinc-500/20 dark:text-zinc-400 dark:ring-zinc-400/20',
    dot: 'bg-zinc-400',
    accent: 'from-zinc-400 via-zinc-300/30 to-transparent',
    glow: 'bg-zinc-400/20',
  },
}

export const fallbackStatusStyle = statusStyles.RETIRED

// Condition names are a guess; unknown values use the default text color.
export const conditionTones: Record<string, string> = {
  NEW: 'text-emerald-600 dark:text-emerald-400',
  GOOD: 'text-emerald-600 dark:text-emerald-400',
  FAIR: 'text-amber-600 dark:text-amber-400',
  POOR: 'text-orange-600 dark:text-orange-400',
  DAMAGED: 'text-rose-600 dark:text-rose-400',
}

export const historyConfig: Record<
  string,
  { label: string; icon: LucideIcon; tile: string }
> = {
  ASSIGNED: {
    label: 'Asset assigned',
    icon: UserCheck,
    tile: 'bg-sky-500/10 text-sky-600 ring-sky-600/20 dark:text-sky-300',
  },
  UNASSIGNED: {
    label: 'Asset unassigned',
    icon: UserMinus,
    tile: 'bg-rose-500/10 text-rose-600 ring-rose-600/20 dark:text-rose-300',
  },
  STATUS_CHANGED: {
    label: 'Status changed',
    icon: RefreshCw,
    tile: 'bg-violet-500/10 text-violet-600 ring-violet-600/20 dark:text-violet-300',
  },
}