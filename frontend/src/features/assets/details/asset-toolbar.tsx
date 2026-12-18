import { ArrowLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function AssetToolbar({
  assetTag,
  onBack,
}: {
  assetTag: string
  onBack: () => void
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Button variant="outline" size="sm" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Back
      </Button>

      <nav className="text-muted-foreground flex items-center gap-1 text-sm">
        <button
          onClick={onBack}
          className="hover:text-foreground transition-colors"
        >
          Assets
        </button>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground font-medium">{assetTag}</span>
      </nav>
    </div>
  )
}