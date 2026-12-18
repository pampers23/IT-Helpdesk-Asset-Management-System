
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import {
  useAsset,
  useAssetHistory,
  useRetireAsset,
  useUnassignAsset,
} from '@/features/assets/use-assets'
import { AssignAssetDialog } from './assign-asset-dialog'
import { AssetDescription } from './details/asset-description'
import { AssetDetailsSkeleton } from './details/asset-details-skeleton'
import { AssetHero } from './details/asset-hero'
import { AssetHistory } from './details/asset-history'
import { AssetSpecs } from './details/asset-specs'
import { AssetStats } from './details/asset-stats'
import { AssetToolbar } from './details/asset-toolbar'
import { AssetUnavailable } from './details/asset-unavailable'

export const AssetDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const assetId = Number(id)

  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false)

  const { data: asset, isLoading, isError } = useAsset(assetId)
  const {
    data: history,
    isLoading: isHistoryLoading,
    isError: isHistoryError,
  } = useAssetHistory(assetId)

  const retireAsset = useRetireAsset()
  const unassignAsset = useUnassignAsset()

  const goBack = () => navigate('/assets')

  if (isLoading) return <AssetDetailsSkeleton />
  if (isError || !asset) return <AssetUnavailable onBack={goBack} />

  const canRetire = asset.status !== 'RETIRED' && asset.status !== 'ASSIGNED'

  const handleRetire = () => {
    const confirmed = window.confirm(
      `Are you sure you want to retire ${asset.assetTag}? This action cannot be easily reversed.`,
    )
    if (!confirmed) return

    retireAsset.mutate(assetId, {
      onSuccess: () => toast.success('Asset retired successfully!'),
      onError: () => toast.error('Failed to retire asset. Please try again.'),
    })
  }

  const handleUnassign = () => {
    const confirmed = window.confirm(
      `Are you sure you want to unassign ${asset.assetTag} from ${asset.assignedTo?.firstName ?? 'the current employee'}?`,
    )
    if (!confirmed) return

    unassignAsset.mutate(assetId, {
      onSuccess: () => toast.success('Asset unassigned successfully!'),
      onError: () => toast.error('Failed to unassign asset. Please try again.'),
    })
  }

  return (
    <div className="space-y-6">
      <AssetToolbar assetTag={asset.assetTag} onBack={goBack} />

      <AssetHero
        asset={asset}
        canRetire={canRetire}
        isRetiring={retireAsset.isPending}
        onEdit={() => navigate(`/assets/${asset.id}/edit`)}
        onRetire={handleRetire}
        onAssign={() => setIsAssignDialogOpen(true)}
        onUnassign={handleUnassign}
      />

      <AssignAssetDialog
        assetId={asset.id}
        assetName={asset.name}
        open={isAssignDialogOpen}
        onOpenChange={setIsAssignDialogOpen}
      />

      <AssetStats asset={asset} />
      <AssetSpecs asset={asset} />
      <AssetDescription description={asset.description} />
      <AssetHistory
        history={history}
        isLoading={isHistoryLoading}
        isError={isHistoryError}
      />
    </div>
  )
}
