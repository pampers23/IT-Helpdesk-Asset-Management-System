
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getTickets, getTicket, getTicketHistory, createTicket } from './ticket-service'
import type { TicketFilters } from '@/lib/types/type'

export const useTickets = (filters: TicketFilters = {}) => {
  return useQuery({
    queryKey: ['tickets', filters],
    queryFn: () => getTickets(filters),
  })
}

export const useTicket = (id: number) => {
  return useQuery({
    queryKey: ['ticket', id],
    queryFn: () => getTicket(id),
    enabled: Number.isInteger(id) && id > 0,
  })
}

export const useTicketHistory = (id: number) => {
  return useQuery({
    queryKey: ['ticket-history', id],
    queryFn: () => getTicketHistory(id),
    enabled: Number.isInteger(id) && id > 0,
  })
}

export const useCreateTicket = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
    },
  })
}