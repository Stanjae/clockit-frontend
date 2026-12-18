import type { CtGetApiResponse, CtPostApiResponse } from './request.types'

export type CtSubscriptionPlanData = {
  id: string
  code: string
  name: string
  description: string
  amount: number
  currency: string
  billingInterval: string
  includedEmployees: number
  extraEmployeeAmount: number
  maxEmployees: number
  maxAdmins: number | null
  maxOffices: number | null
  features: {
    apiAccess: boolean
    auditLogs: boolean
    geofencing: boolean
    basicReports: boolean
    qrVerification: boolean
    advancedReports: boolean
    prioritySupport: boolean
    shiftManagement: boolean
    attendanceTracking: boolean
    employeeManagement: boolean
  }
  isActive: boolean
  hasActiveSubscription?: boolean
  sortOrder: number
  isCustomPricing: boolean
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

export type CtSubscriptionPlansResponse = CtGetApiResponse<
  CtSubscriptionPlanData[]
>

export type CtValidatePlanInput = {
  organizationId: string
  code: string
  billingCycle: string
}

export type ValidatePlanResponse = CtGetApiResponse<{
  checkoutKey: string
}>

export type CtSubscriptionPlanByIdResponse = CtGetApiResponse<CtSubscriptionPlanData>

export type CtInitializePaymentInput = {
  checkoutKey: string
  extraEmployeeCount: number
  paymentMethod: string
}

export type CtInitializePaymentResponse = CtPostApiResponse<{
  paymentUrl: string
  accessCode: string
  checkoutSessionId: string
  paymentMethod: string
}>

export type CtOrganizationSubscriptionResponse = CtGetApiResponse<{
  subscription: {
    id: string
    organizationId: string
    planId: string
    status: string
    billingInterval: string
    baseAmount: number
    extraEmployeeAmount: number
    includedEmployees: number
    currency: string
    billedEmployeeCount: number
    startedAt: string
    currentPeriodStart: string
    currentPeriodEnd: string
    trialEndsAt: string | null
    cancelledAt: string | null
    endedAt: string | null
    createdAt: string
    updatedAt: string
  }
  organization: {
    id: string
    name: string
    slug: string
    timezone: string
    logo: string
    description: string
    organizationType: string
    phone: string
    email: string
    country: string
    industry: string
    status: string
    createdAt: string
    userId: string
    updatedAt: string
  }
  paymentReference: string
  plan: CtSubscriptionPlanData
}>