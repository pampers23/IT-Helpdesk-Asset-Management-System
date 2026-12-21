import { useState } from 'react'
import { Check, Search, UserRound } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export type PickerItem = {
  id: number
  title: string
  subtitle?: string
  leading: React.ReactNode
}

export function PickerList({
  items,
  selectedId,
  onSelect,
  isLoading,
  isError,
  disabled,
  searchPlaceholder,
  emptyText,
  errorText,
  maxHeightClass = 'max-h-56',
}: {
  items: PickerItem[]
  selectedId: number | null
  onSelect: (id: number) => void
  isLoading: boolean
  isError?: boolean
  disabled?: boolean
  searchPlaceholder: string
  emptyText: string
  errorText: string
  maxHeightClass?: string
}) {
  const [search, setSearch] = useState('')
  const term = search.trim().toLowerCase()
  const filtered = items.filter(
    (item) =>
      !term ||
      item.title.toLowerCase().includes(term) ||
      item.subtitle?.toLowerCase().includes(term),
  )

  return (
    <div className="space-y-2">
      <div className="relative">
        <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={searchPlaceholder}
          disabled={isLoading || isError || disabled}
          aria-label={searchPlaceholder}
          className="pl-9"
        />
      </div>

      <div
        role="listbox"
        className={cn(
          'bg-muted/30 space-y-1 overflow-y-auto rounded-xl border p-1.5',
          maxHeightClass,
        )}
      >
        {isLoading &&
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-2">
              <div className="bg-muted size-9 animate-pulse rounded-full" />
              <div className="flex-1 space-y-1.5">
                <div className="bg-muted h-3.5 w-32 animate-pulse rounded" />
                <div className="bg-muted h-3 w-24 animate-pulse rounded" />
              </div>
            </div>
          ))}

        {isError && (
          <p className="text-destructive px-3 py-6 text-center text-sm">
            {errorText}
          </p>
        )}

        {!isLoading && !isError && filtered.length === 0 && (
          <div className="text-muted-foreground flex flex-col items-center gap-2 px-3 py-6 text-center">
            <UserRound className="size-5 opacity-50" />
            <p className="text-sm">
              {items.length ? 'No results match your search.' : emptyText}
            </p>
          </div>
        )}

        {filtered.map((item) => {
          const isSelected = item.id === selectedId
          return (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              disabled={disabled}
              onClick={() => onSelect(item.id)}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors outline-none',
                'hover:bg-accent focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                isSelected && 'bg-primary/10 ring-primary/30 ring-1 ring-inset',
              )}
            >
              {item.leading}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{item.title}</p>
                {item.subtitle && (
                  <p className="text-muted-foreground truncate text-xs">
                    {item.subtitle}
                  </p>
                )}
              </div>
              {isSelected && <Check className="text-primary size-4 shrink-0" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}