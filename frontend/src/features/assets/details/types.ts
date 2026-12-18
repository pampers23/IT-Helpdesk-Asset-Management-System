import type { useAsset, useAssetHistory } from '@/features/assets/use-assets'

export type Asset = NonNullable<ReturnType<typeof useAsset>['data']>
export type AssetHistoryItem = NonNullable<
  ReturnType<typeof useAssetHistory>['data']
>[number]