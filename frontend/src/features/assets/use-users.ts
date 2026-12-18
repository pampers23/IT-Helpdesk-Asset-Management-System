import { useQuery } from '@tanstack/react-query'
import { getUsers } from '@/lib/services/user-service'

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
    select: (users) =>
      users.filter(
        (user) => user.role === 'EMPLOYEE' && user.isActive,
      ),
  })
}