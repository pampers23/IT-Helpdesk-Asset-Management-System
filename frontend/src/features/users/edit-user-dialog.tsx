import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Pencil } from 'lucide-react'
import { toast } from 'sonner'
import { updateUserSchema, type UpdateUserFormValues } from '@/zod-schema'
import type { ManagedUser } from '@/lib/types/type'
import { useAuth } from '@/features/auth/use-auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useUpdateUser } from './use-users'
import { getErrorMessage } from './components/lib'
import { RolePicker } from './components/role-picker'
import { UserAvatar } from './components/ui'

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="text-destructive text-sm">
      {message}
    </p>
  )
}

export function EditUserDialog({
  user,
  open,
  onOpenChange,
}: {
  user: ManagedUser
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { user: currentUser } = useAuth()
  const updateUser = useUpdateUser()
  const isSelf = currentUser?.id === user.id

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<UpdateUserFormValues>({
    resolver: zodResolver(updateUserSchema),
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    },
  })

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && updateUser.isPending) return
    onOpenChange(nextOpen)
  }

  const onSubmit = (values: UpdateUserFormValues) => {
    updateUser.mutate(
      { id: user.id, payload: values },
      {
        onSuccess: () => {
          toast.success('User updated successfully!')
          onOpenChange(false)
        },
        onError: (error) => {
          toast.error(getErrorMessage(error, 'Failed to update user.'))
        },
      },
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <div className="mb-1 flex items-center gap-3">
            <UserAvatar
              firstName={user.firstName}
              lastName={user.lastName}
              className="size-11 text-sm"
            />
            <div className="bg-muted text-muted-foreground ring-border flex size-6 items-center justify-center rounded-full ring-1 ring-inset">
              <Pencil className="size-3" />
            </div>
          </div>
          <DialogTitle>Edit user</DialogTitle>
          <DialogDescription>
            Update the account information and system role.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="space-y-5 py-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-firstName">First name</Label>
                <Input
                  id="edit-firstName"
                  aria-invalid={!!errors.firstName}
                  {...register('firstName')}
                />
                <FieldError message={errors.firstName?.message} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-lastName">Last name</Label>
                <Input
                  id="edit-lastName"
                  aria-invalid={!!errors.lastName}
                  {...register('lastName')}
                />
                <FieldError message={errors.lastName?.message} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-email">Email</Label>
              <Input
                id="edit-email"
                type="email"
                aria-invalid={!!errors.email}
                {...register('email')}
              />
              <FieldError message={errors.email?.message} />
            </div>

            <div className="space-y-2">
              <Label>Role</Label>
              <Controller
                name="role"
                control={control}
                render={({ field }) => (
                  <RolePicker
                    value={field.value}
                    onChange={field.onChange}
                    disabled={updateUser.isPending || isSelf}
                  />
                )}
              />
              {isSelf && (
                <p className="text-muted-foreground text-xs">
                  You can't change your own role.
                </p>
              )}
              <FieldError message={errors.role?.message} />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={updateUser.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={updateUser.isPending || !isDirty}>
              {updateUser.isPending ? 'Saving...' : 'Save changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}