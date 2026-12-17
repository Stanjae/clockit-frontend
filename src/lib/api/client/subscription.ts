import Client from '#/lib/config/axios.config'
import type {
  CtSubscriptionPlanByIdResponse,
  CtSubscriptionPlansResponse,
  CtValidatePlanInput,
  CtInitializePaymentInput,
  ValidatePlanResponse,
  CtInitializePaymentResponse,
  CtOrganizationSubscriptionResponse,
} from '#/lib/types'
import { ENDPOINTS } from './endpoints'

export const SubscriptionClient = {
  /**
   * Description: get subscription plans from the server.
   * @returns The subscription plans.
   */
  getSubscriptionPlans: async () => {
    return await Client.get<CtSubscriptionPlansResponse>(
      ENDPOINTS.subscriptionPlans,
    )
  },
  /**
   * Description: validate a subscription plan for an organization.
   * @param input The input data for validating the plan.
   * @returns The checkout key for the validated plan.
   */
  validatePlan: async (input: CtValidatePlanInput) => {
    return await Client.post<ValidatePlanResponse>(
      ENDPOINTS.validatePlan,
      input,
    )
  },

  /**
   * Description: get a subscription plan by its ID.
   * @param id The ID of the subscription plan.
   * @returns {CtSubscriptionPlanByIdResponse} The subscription plan.
   */
  getSubscriptionPlanById: async (id: string) => {
    return await Client.get<CtSubscriptionPlanByIdResponse>(
      `${ENDPOINTS.subscriptionPlans}/${id}`,
    )
  },

  /**
   * Description: initialize a payment for a subscription plan.
   * @param input The input data for initializing the payment.
   * @returns {CtInitializePaymentResponse} The result of the payment initialization.
   * @type {CtInitializePaymentResponse}
   */
  initializePayment: async (input: CtInitializePaymentInput) => {
    return await Client.post<CtInitializePaymentResponse>(
      ENDPOINTS.initializePayment,
      input,
    )
  },
  /**
   * Description: get the subscription plan details for an organization.
   * @param organizationId The ID of the organization.
   * @returns The subscription plan details for the organization.
   */
  getOrganizationPlanDetails: async (organizationId: string) => {
    return await Client.get<CtOrganizationSubscriptionResponse>(
      ENDPOINTS.organizationPlanDetails.replace(
        ':organizationId',
        organizationId,
      ),
    )
  },
}
