import { ShieldCheck, UserRound, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const roleOptions: {
  value: string
  label: string
  description: string
  icon: LucideIcon
  tone: string
}[] = [
  {
    value: 'EMPLOYEE',
    label: 'Employee',
    description: 'Submits and tracks their own tickets.',
    icon: UserRound,
    tone: 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-300',
  },
  {
    value: 'IT_TECHNICIAN',
    label: 'IT Technician',
    description: 'Works on tickets, assets and maintenance.',
    icon: Wrench,
    tone: 'bg-sky-500/10 text-sky-600 dark:text-sky-300',
  },
  {
    value: 'ADMIN',
    label: 'Admin',
    description: 'Full access, including user management.',
    icon: ShieldCheck,
    tone: 'bg-violet-500/10 text-violet-600 dark:text-violet-300',
  },
]

export function RolePicker({
  value,
  onChange,
  disabled,
}: {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}) {
  return (
    <div role="radiogroup" aria-label="Role" className="grid gap-2">
      {roleOptions.map((option) => {
        const Icon = option.icon
        const selected = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={cn(
              'flex items-center gap-3 rounded-xl border p-3 text-left transition-colors outline-none',
              'hover:bg-accent focus-visible:ring-ring/50 focus-visible:ring-[3px]',
              'disabled:pointer-events-none disabled:opacity-60',
              selected &&
                'bg-primary/10 border-primary/40 ring-primary/30 ring-1 ring-inset',
            )}
          >
            <div
              className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-lg',
                option.tone,
              )}
            >
              <Icon className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{option.label}</p>
              <p className="text-muted-foreground text-xs">
                {option.description}
              </p>
            </div>
            <span
              className={cn(
                'flex size-4 shrink-0 items-center justify-center rounded-full border',
                selected && 'border-primary',
              )}
            >
              {selected && <span className="bg-primary size-2 rounded-full" />}
            </span>
          </button>
        )
      })}
    </div>
  )
}