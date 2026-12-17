import type { StateCreator } from 'zustand'
import type { CtOrganizationDetails } from '../types/store.types'

const initialState: {
  currentOrganization: CtOrganizationDetails | null
  checkoutInfo: { checkoutKey: string | null, planId: string | null, billingType: string | null } | null
} = {
  currentOrganization: null,
  checkoutInfo: null
}

export type CtAuth = typeof initialState & {
  setOrganizationDetails: (companyDetails: CtOrganizationDetails | null) => void
  clearOrganizationDetails: () => void
  setCheckoutKey: (checkoutKey: string | null, planId: string | null, billingType: string | null) => void
  clearSubscriptionPlan: () => void
}

export const createAuthSlice: StateCreator<CtAuth, [], [], CtAuth> = (set) => ({
  ...initialState,
  setOrganizationDetails: (details) => set(() => ({ currentOrganization: details })),
  clearOrganizationDetails: () => set(() => ({ currentOrganization: null })),
  setCheckoutKey: (checkoutKey, planId, billingType) => set(() => ({ checkoutInfo: { checkoutKey, planId, billingType } })),
  clearSubscriptionPlan: () => set(() => ({ checkoutInfo: { checkoutKey: null, planId: null, billingType: null } })),
})
