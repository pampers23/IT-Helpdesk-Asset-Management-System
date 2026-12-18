import { ArrowLeft, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function AssetUnavailable({ onBack }: { onBack: () => void }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
      <div className="bg-destructive/10 text-destructive ring-destructive/20 flex size-12 items-center justify-center rounded-full ring-1 ring-inset">
        <TriangleAlert className="size-6" />
      </div>
      <div className="space-y-1">
        <h1 className="text-lg font-semibold">Asset unavailable</h1>
        <p className="text-muted-foreground text-sm">
          The asset may not exist or you may not have permission to view it.
        </p>
      </div>
      <Button variant="outline" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Back to assets
      </Button>
    </div>
  )
}