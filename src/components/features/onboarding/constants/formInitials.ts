export const createOrganizationFormInitials = {
  name: '',
  slug: '',
  logo: undefined as File | undefined,
  email: '',
  description: '',
  organizationType: '',
  industry: '',
  phone: '',
  timezone: '',
  country: 'NG',
}

export const updateOrganizationFormInitials = {
  id: '',
  ...createOrganizationFormInitials,
}