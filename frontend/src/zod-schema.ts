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

export type TicketFormValues = z.infer<typeof ticketSchema>
