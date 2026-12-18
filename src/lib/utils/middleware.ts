import { authClient } from '../config/better-auth.config'
import { redirect } from '@tanstack/react-router'

export const handleAuthMiddleware = async () => {
    const { data } = await authClient.getSession()

    if (data?.session) {
      throw redirect({ to: data?.user.isSystemAdmin ? '/organizations':'/' })
    }
}


export const handleAuthenticatedRoutesMiddleware = async () => {
  const { data, error } = await authClient.getSession()

  if (error) {
    throw new Error(error.message)
  }

  if (!data?.session) {
    throw redirect({ to: '/auth/login' })
  }
}