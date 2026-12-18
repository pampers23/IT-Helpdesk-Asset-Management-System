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

export type AssetFormValues = z.infer<typeof assetSchema>
export type TicketFormValues = z.infer<typeof ticketSchema>