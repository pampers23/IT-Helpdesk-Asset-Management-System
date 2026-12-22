import { z } from 'zod'

export const ticketSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  description: z.string().trim().min(1, 'Description is required'),
  category: z.enum([
    'HARDWARE',
    'SOFTWARE',
    'NETWORK',
    'SECURITY',
    'OTHER',
  ]),
  priority: z.enum([
    'LOW',
    'MEDIUM',
    'HIGH',
    'CRITICAL',
  ]),
  assetId: z.number().int().positive().optional(),
})

export const assetSchema = z.object({
  assetTag: z.string().trim().min(1, 'Asset tag is required'),
  name: z.string().trim().min(1, 'Asset name is required'),
  description: z.string().optional(),
  category: z.enum([
    'LAPTOP',
    'DESKTOP',
    'MONITOR',
    'PRINTER',
    'NETWORK_DEVICE',
    'PERIPHERAL',
    'OTHER',
  ]),
  serialNumber: z.string().optional(),
  brand: z.string().optional(),
  model: z.string().optional(),
  condition: z.enum([
    'NEW',
    'GOOD',
    'FAIR',
    'POOR',
    'DAMAGED',
  ]),
})

export const userSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['ADMIN', 'IT_TECHNICIAN', 'EMPLOYEE']),
})

export const updateUserSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Enter a valid email address'),
  role: z.enum(['ADMIN', 'IT_TECHNICIAN', 'EMPLOYEE']),
})


export type UpdateUserFormValues = z.infer<typeof updateUserSchema>
export type UserFormValues = z.infer<typeof userSchema>
export type AssetFormValues = z.infer<typeof assetSchema>
export type TicketFormValues = z.infer<typeof ticketSchema>