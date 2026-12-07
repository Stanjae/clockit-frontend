import { authClient, useCtForm, type CtBy2ColsFormField } from '#/lib'
import { useNavigate } from '@tanstack/react-router'
import { loginFormInitials } from '../constants'
import { loginSchema, type CtLoginSchemaPayload } from '../schema'
import { useState } from 'react'
import { notifications } from '@mantine/notifications'
import type { AuthResponse } from '#/lib/types'

const useSignUpForm = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const form = useCtForm({
    defaultValues: loginFormInitials,
    schema: loginSchema,
  })

  const isFormValid = form.isValid() && form.isDirty()

  const fields: CtBy2ColsFormField[] = [
    {
      name: 'email',
      label: 'Work Email',
      type: 'text',
      cols: 12,
      required: true,
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      cols: 12,
      required: true,
    },
  ]

  const handleSubmit = async () => {
    form.onSubmit(async (vals: unknown) => {
      const values = vals as CtLoginSchemaPayload
      try {
        await authClient.signIn.email(
          {
            email: values.email, // user email address
            password: values.password,
            rememberMe: true,
          },
          {
            onRequest: () => {
              setLoading(true)
            },
            onSuccess: (ctx) => {
              const data = ctx.data as AuthResponse
              console.log('Login successful:', data)
              notifications.show({
                title: 'Success',
                message: 'Logged in successfully. Redirecting...',
                color: 'green',
              })
              setLoading(false)

              if (!data.user.emailVerified) {
                navigate({ to: '/auth/email-verification', replace: true })
                return
              }
              if (data.user.isSystemAdmin) {
                if (!data.hasCreatedOrganization) {
                  navigate({ to: '/get-started', replace: true })
                  return
                }
                navigate({ to: '/organizations', replace: true })
                return
              }
            },
            onError: (ctx) => {
              notifications.show({
                title: 'Error',
                message: ctx.error.message,
                color: 'red',
              })
              setLoading(false)
            },
          },
        )
      } catch (error) {
        console.error('Error during login:', error)
      }
    })()
  }

  return { fields, form, handleSubmit, loading, isFormValid }
}

export default useSignUpForm
