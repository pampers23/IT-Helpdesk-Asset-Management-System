import { CircleCheck, CircleX, Play } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const statuses = ['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'] as const

export type EditableStatus = 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

export const statusStyles: Record<string, { badge: string; dot: string }> = {
  OPEN: {
    badge: 'bg-sky-500/10 text-sky-700 ring-sky-600/20 dark:text-sky-300 dark:ring-sky-400/25',
    dot: 'bg-sky-500',
  },
  IN_PROGRESS: {
    badge: 'bg-amber-500/10 text-amber-700 ring-amber-600/25 dark:text-amber-300 dark:ring-amber-400/25',
    dot: 'bg-amber-500',
  },
  COMPLETED: {
    badge: 'bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:text-emerald-300 dark:ring-emerald-400/25',
    dot: 'bg-emerald-500',
  },
  CANCELLED: {
    badge: 'bg-zinc-500/10 text-zinc-600 ring-zinc-500/20 dark:text-zinc-400 dark:ring-zinc-400/20',
    dot: 'bg-zinc-400',
  },
}

export const statusOptions: Record<
  EditableStatus,
  { label: string; description: string; icon: LucideIcon; tone: string }
> = {
  IN_PROGRESS: {
    label: 'In progress',
    description: 'Work has started on this asset.',
    icon: Play,
    tone: 'bg-amber-500/10 text-amber-600 dark:text-amber-300',
  },
  COMPLETED: {
    label: 'Completed',
    description: 'The work is done. Resolution notes are required.',
    icon: CircleCheck,
    tone: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  },
  CANCELLED: {
    label: 'Cancelled',
    description: 'The work is no longer needed.',
    icon: CircleX,
    tone: 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-300',
  },
}