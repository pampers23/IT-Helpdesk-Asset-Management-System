
import { api } from '@/lib/api'
import type { Ticket, TicketFilters, TicketListResponse, TicketHistory, } from '@/lib/types/type'
import type { TicketFormValues } from '@/zod-schema'

export const getTickets = async (
  filters: TicketFilters = {},
): Promise<TicketListResponse> => {
  const { data } = await api.get<TicketListResponse>('/tickets', {
    params: filters,
  })

  return data
}

export const getTicket = async (id: number): Promise<Ticket> => {
  const { data } = await api.get<Ticket>(`/tickets/${id}`)
  return data
}

export const getTicketHistory = async (
  id: number,
): Promise<TicketHistory[]> => {
  const { data } = await api.get<TicketHistory[]>(`/tickets/${id}/history`)
  return data
}

export const createTicket = async (
  values: TicketFormValues,
): Promise<Ticket> => {
  const { data } = await api.post<Ticket>('/tickets', values)
  return data
}