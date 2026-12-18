import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { OrganizationClient } from '../client/organization'
import { notifications } from '@mantine/notifications'
import { ENDPOINTS } from '../client'

export const useCreateOrganization = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: OrganizationClient.createOrganization,
    onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: [ENDPOINTS.organization] })
      notifications.show({
        title: 'Success',
        message: 'Organization created successfully',
        color: 'green',
      })
    },
  })
}

export const useFetchOrganizations = () => {
  return useQuery({
    queryKey: [ENDPOINTS.organization],
    queryFn: OrganizationClient.fetchOrganizations,
  })
}

export const useFetchOrganizationById = (id: string) => {
  return useQuery({
    queryKey: [ENDPOINTS.organization, id],
    queryFn: () => OrganizationClient.fetchOrganizationById(id),
    enabled: !!id,
  })
}

export const useDeleteOrganization = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: OrganizationClient.deleteOrganization,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ENDPOINTS.organization] })
      notifications.show({
        title: 'Success',
        message: 'Organization deleted successfully',
        color: 'green',
      })
    },
  })
}

export const useUpdateOrganization = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: OrganizationClient.updateOrganization,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ENDPOINTS.organization] })
      notifications.show({
        title: 'Success',
        message: 'Organization updated successfully',
        color: 'green',
      })
    },
  })
}
