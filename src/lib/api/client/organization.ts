import type { CtCreateOrganizationSchemaPayload, CtUpdateOrganizationSchemaPayload } from '#/components/features/onboarding/schema'
import Client from '#/lib/config/axios.config'
import type { CtCreateOrganizationResponse, CtFetchOrganizationByIdResponse, CtFetchOrganizationsResponse } from '#/lib/types'
import { ENDPOINTS } from './endpoints'

export const OrganizationClient = {
  /**
   * Description: Creates an organization.
   * @param data - The organization data to create.
   * @returns The created organization.
   */
  createOrganization: async (data: CtCreateOrganizationSchemaPayload) => {
    return await Client.post<CtCreateOrganizationResponse>(ENDPOINTS.organization, data)
  },

  /**
   * Description: Fetches all organizations.
   * @returns The list of organizations.
   */
  fetchOrganizations: async () => {
    return await Client.get<CtFetchOrganizationsResponse>(ENDPOINTS.organization)
  },

  /**
   * Description: Fetches a single organization by ID.
   * @param id - The ID of the organization to fetch.
   * @returns The organization data.
   */
  fetchOrganizationById: async (id: string) => {
    return await Client.get<CtFetchOrganizationByIdResponse>(`${ENDPOINTS.organization}/${id}`)
  },

  /**
   * Description: Deletes an organization by ID.
   * @param id - The ID of the organization to delete.
   * @returns The response from the delete operation.
   */
  deleteOrganization: async (id: string) => {
      return await Client.delete(`${ENDPOINTS.organization}/${id}`)
    },

  /**
   * Description: Updates an organization by ID.
   * @param id - The ID of the organization to update.
   * @param data - The updated organization data.
   * @returns The response from the update operation.
   */
  updateOrganization: async ({id, ...rest}: CtUpdateOrganizationSchemaPayload) => {
    return await Client.patch(`${ENDPOINTS.organization}/${id}`, rest)
  }
}
