import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ArrowLeft, Send } from 'lucide-react'
import { ticketSchema, type TicketFormValues } from '@/zod-schema'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCreateTicket } from '@/features/tickets/use-tickets'
import { cn } from '@/lib/utils'
import { useAvailableAssets } from '@/features/assets/use-assets'

const categories = [
  { value: 'HARDWARE', label: 'Hardware' },
  { value: 'SOFTWARE', label: 'Software' },
  { value: 'NETWORK', label: 'Network' },
  { value: 'SECURITY', label: 'Security' },
  { value: 'OTHER', label: 'Other' },
]

const priorities = [
  { value: 'LOW', label: 'Low', dot: 'bg-gray-400' },
  { value: 'MEDIUM', label: 'Medium', dot: 'bg-blue-500' },
  { value: 'HIGH', label: 'High', dot: 'bg-orange-500' },
  { value: 'CRITICAL', label: 'Critical', dot: 'bg-red-500' },
]

const DESCRIPTION_MAX = 1000

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="text-destructive text-sm">
      {message}
    </p>
  )
}

export function CreateTicketForm() {
  const navigate = useNavigate()
  const createTicket = useCreateTicket()
  const {
    data: availableAssets,
    isLoading: isLoadingAssets,
    isError: isAssetsError,
  } = useAvailableAssets()
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: { title: '', description: '', category: 'HARDWARE', priority: 'MEDIUM' },
  })

  const descriptionLength = watch('description')?.length ?? 0
  const assetOptions = (availableAssets ?? []).map((asset) => ({
    value: String(asset.id),
    label: `${asset.assetTag} — ${asset.name}`,
  }))

  const onSubmit = (values: TicketFormValues) => {
    createTicket.mutate(values, {
      onSuccess: () => {
        toast.success('Ticket created successfully!')
        navigate('/tickets')
      },
      onError: () => {
        toast.error('Failed to create ticket. Please try again.')
      },
    })
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button type="button" variant="ghost" size="sm" className="-ml-2" onClick={() => navigate('/tickets')}>
        <ArrowLeft className="size-4" />
        Back to tickets
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Create a new ticket</CardTitle>
          <CardDescription>Describe the problem and our IT team will pick it up.</CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g. Cannot connect to the network"
                aria-invalid={!!errors.title}
                {...register('title')}
              />
              <FieldError message={errors.title?.message} />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <Select
                      items={categories}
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
                <Label htmlFor="priority">Priority</Label>
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <Select
                      items={priorities}
                      value={field.value}
                      onValueChange={(value) => {
                        if (value !== null) field.onChange(value)
                      }}
                    >
                      <SelectTrigger id="priority" className="w-full">
                        <SelectValue placeholder="Select a priority" />
                      </SelectTrigger>
                      <SelectContent>
                        {priorities.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            <span className="flex items-center gap-2">
                              <span className={cn('size-2 rounded-full', item.dot)} />
                              {item.label}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError message={errors.priority?.message} />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="assetId">Related asset (optional)</Label>
                <Controller
                  name="assetId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      items={assetOptions}
                      value={field.value ? String(field.value) : null}
                      onValueChange={(value) => {
                        field.onChange(value ? Number(value) : undefined)
                      }}
                      disabled={isLoadingAssets || isAssetsError}
                    >
                      <SelectTrigger id="assetId" className="w-full">
                        <SelectValue
                          placeholder={
                            isLoadingAssets
                              ? 'Loading assets...'
                              : isAssetsError
                                ? 'Unable to load assets'
                                : 'Select an asset (optional)'
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {assetOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <p className="text-muted-foreground text-xs">
                  Select the device related to your issue, if applicable.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="description">Description</Label>
                <span className="text-muted-foreground text-xs">
                  {descriptionLength}/{DESCRIPTION_MAX}
                </span>
              </div>
              <textarea
                id="description"
                rows={6}
                maxLength={DESCRIPTION_MAX}
                placeholder="What happened? Include any error messages and what you were doing."
                aria-invalid={!!errors.description}
                className={cn(
                  'border-input bg-background placeholder:text-muted-foreground w-full resize-y rounded-lg border px-3 py-2 text-sm shadow-xs outline-none transition-colors',
                  'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                  errors.description && 'border-destructive focus-visible:ring-destructive/30',
                )}
                {...register('description')}
              />
              <FieldError message={errors.description?.message} />
            </div>
          </CardContent>

          <CardFooter className="mt-6 flex justify-end gap-3 border-t pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/tickets')}
              disabled={createTicket.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={createTicket.isPending}>
              <Send className="size-4" />
              {createTicket.isPending ? 'Submitting...' : 'Submit ticket'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}