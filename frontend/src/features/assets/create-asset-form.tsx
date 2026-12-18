import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ArrowLeft, Save } from 'lucide-react'

import { assetSchema, type AssetFormValues } from '@/zod-schema'
import { useCreateAsset } from '@/features/assets/use-assets'

import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const categories = [
  { value: 'LAPTOP', label: 'Laptop' },
  { value: 'DESKTOP', label: 'Desktop' },
  { value: 'MONITOR', label: 'Monitor' },
  { value: 'PRINTER', label: 'Printer' },
  { value: 'NETWORK_DEVICE', label: 'Network Device' },
  { value: 'PERIPHERAL', label: 'Peripheral' },
  { value: 'OTHER', label: 'Other' },
]

const conditions = [
  { value: 'NEW', label: 'New' },
  { value: 'GOOD', label: 'Good' },
  { value: 'FAIR', label: 'Fair' },
  { value: 'POOR', label: 'Poor' },
  { value: 'DAMAGED', label: 'Damaged' },
]

function FieldError({ message }: { message?: string }) {
  if (!message) return null

  return (
    <p role="alert" className="text-destructive text-sm">
      {message}
    </p>
  )
}

export function CreateAssetForm() {
  const navigate = useNavigate()
  const createAsset = useCreateAsset()

  const form = useForm<AssetFormValues>({
    resolver: zodResolver(assetSchema),
    defaultValues: {
      assetTag: '',
      name: '',
      description: '',
      category: 'LAPTOP',
      serialNumber: '',
      brand: '',
      model: '',
      condition: 'NEW',
    },
  })

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = form

  const onSubmit = (values: AssetFormValues) => {
    createAsset.mutate(values, {
      onSuccess: () => {
        toast.success('Asset created successfully!')
        navigate('/assets')
      },
      onError: () => {
        toast.error('Failed to create asset. Please check for duplicate asset tags or serial numbers.')
      },
    })
  }

    return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="-ml-2"
        onClick={() => navigate('/assets')}
      >
        <ArrowLeft className="size-4" />
        Back to assets
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Register a new asset</CardTitle>
          <CardDescription>
            Enter the equipment details to add it to your asset inventory.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="assetTag">Asset Tag</Label>
                <Input
                  id="assetTag"
                  placeholder="e.g. LAP-001"
                  aria-invalid={!!errors.assetTag}
                  {...register('assetTag')}
                />
                <FieldError message={errors.assetTag?.message} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Asset Name</Label>
                <Input
                  id="name"
                  placeholder="e.g. Dell Latitude 5440"
                  aria-invalid={!!errors.name}
                  {...register('name')}
                />
                <FieldError message={errors.name?.message} />
              </div>
            </div>

                          <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        if (value !== null) field.onChange(value)
                      }}
                    >
                      <SelectTrigger id="category" className="w-full">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError message={errors.category?.message} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="condition">Condition</Label>
                <Controller
                  name="condition"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        if (value !== null) field.onChange(value)
                      }}
                    >
                      <SelectTrigger id="condition" className="w-full">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        {conditions.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError message={errors.condition?.message} />
              </div>

                          <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <textarea
                id="description"
                rows={4}
                placeholder="Additional information about this asset..."
                className="border-input bg-background placeholder:text-muted-foreground w-full resize-y rounded-lg border px-3 py-2 text-sm shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                {...register('description')}
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="brand">Brand (optional)</Label>
                <Input
                  id="brand"
                  placeholder="e.g. Dell"
                  {...register('brand')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="model">Model (optional)</Label>
                <Input
                  id="model"
                  placeholder="e.g. Latitude 5440"
                  {...register('model')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="serialNumber">Serial Number (optional)</Label>
                <Input
                  id="serialNumber"
                  placeholder="Enter serial number"
                  {...register('serialNumber')}
                />
              </div>
            </div>
                      </CardContent>

          <CardFooter className="mt-6 flex justify-end gap-3 border-t pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/assets')}
              disabled={createAsset.isPending}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={createAsset.isPending}>
              <Save className="size-4" />
              {createAsset.isPending ? 'Saving...' : 'Create Asset'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}