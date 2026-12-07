export type AuthResponse = {
  user: {
    id: string
    createdAt: Date
    updatedAt: Date
    email: string
    emailVerified: boolean
    name: string
    image?: string | null | undefined
    isSystemAdmin: boolean
  }
  url: string
  token: string
  hasCreatedOrganization: boolean
}