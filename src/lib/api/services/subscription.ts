import { useMutation, useQuery } from '@tanstack/react-query'
import { ENDPOINTS, SubscriptionClient } from '../client'
import type { CtOrganizationSubscriptionResponse } from '#/lib/types'

export const useGetSubscriptionPlans = (userId?: string) => {
  return useQuery({
    queryKey: [ENDPOINTS.subscriptionPlans, userId],
    queryFn: SubscriptionClient.getSubscriptionPlans,
  })
}

export const useValidatePlan = () => {
  return useMutation({
    mutationFn: SubscriptionClient.validatePlan,
  })
}

export const useGetSubscriptionPlanById = (id: string) => {
  return useQuery({
    queryKey: [ENDPOINTS.subscriptionPlans, id],
    queryFn: () => SubscriptionClient.getSubscriptionPlanById(id),
    enabled: !!id,
  })
}

export const useInitializePayment = () => {
  return useMutation({
    mutationFn: SubscriptionClient.initializePayment,
  })
}

export const useGetOrganizationPlanDetails = <TSelected>(
  organizationId: string,
  select?: (data: CtOrganizationSubscriptionResponse) => TSelected,
) => {
  return useQuery({
    queryKey: [ENDPOINTS.organizationPlanDetails, organizationId],
    queryFn: () =>
      SubscriptionClient.getOrganizationPlanDetails(organizationId),
    enabled: !!organizationId,
    select,
  })
}
