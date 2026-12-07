import { useNavigate } from '@tanstack/react-router'
import { authClient } from '../config'
import { notifications } from '@mantine/notifications'

const useAuth = () => {
  const navigate = useNavigate()
  const { data: session, isPending, error, refetch } = authClient.useSession()

  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            notifications.show({
              title: 'Signed Out',
              message: 'You have been signed out successfully.',
              color: 'green',
            })
            navigate({ to: '/auth/login', replace: true })
          },
        },
      })
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return { session, isPending, error, refetch, handleSignOut }
}

export default useAuth
