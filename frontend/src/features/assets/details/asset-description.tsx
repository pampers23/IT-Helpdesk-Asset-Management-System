import { FileText } from 'lucide-react'
import { SectionCard } from './ui'

export function AssetDescription({ description }: { description?: string | null }) {
  return (
    <SectionCard icon={FileText} title="Description">
      <p className="max-w-4xl text-sm leading-7 whitespace-pre-wrap">
        {description || (
          <span className="text-muted-foreground">
            No description available.
          </span>
        )}
      </p>
    </SectionCard>
  )
}