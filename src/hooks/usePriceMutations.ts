import { useMutation, useQueryClient } from '@tanstack/react-query'
import { confirmPrice, submitPrice, type SubmitPricePayload } from '@/services/priceService'
import { MOCK_CURRENT_USER } from '@/lib/mockData'

export function useSubmitPrice() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: SubmitPricePayload) => submitPrice(payload, MOCK_CURRENT_USER.name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stations'] })
      queryClient.invalidateQueries({ queryKey: ['station'] })
    },
  })
}

export function useConfirmPrice() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (priceId: string) => confirmPrice(priceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stations'] })
      queryClient.invalidateQueries({ queryKey: ['station'] })
    },
  })
}
