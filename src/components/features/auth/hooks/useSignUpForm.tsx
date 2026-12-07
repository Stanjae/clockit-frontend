import {
  authClient,
  useCountdown,
  useCtForm,
  type CtBy2ColsFormField,
} from '#/lib'
import { useNavigate } from '@tanstack/react-router'
import { signUpFormInitials } from '../constants'
import { signUpSchema } from '../schema'
import { useState } from 'react'
import { notifications } from '@mantine/notifications'
import type { AuthResponse } from '#/lib/types'

const useSignUpForm = () => {
  const navigate = useNavigate()
  const { startCountdown } = useCountdown({
    storageKey: 'clockit-verification-countdown',
    defaultSeconds: 45,
  })
  const [loading, setLoading] = useState(false)

  const form = useCtForm({
    defaultValues: signUpFormInitials,
    schema: signUpSchema,
  })

  const isFormValid = form.isValid() && form.isDirty() && form.getValues().terms

  const fields: CtBy2ColsFormField[] = [
    {
      name: 'firstName',
      label: 'First Name',
      type: 'text',
      cols: 6,
      required: true,
    },
    {
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
      cols: 6,
      required: true,
    },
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
    {
      label: 'I agree to the terms and conditions and privacy policy',
      type: 'checkbox',
      cols: 12,
      name: 'terms',
    },
  ]

  const handleSubmit = async () => {
    form.onSubmit(async (values: any) => {
      try {
        await authClient.signUp.email(
          {
            email: values.email, // user email address
            password: values.password, // user password -> min 8 characters by default
            name: `${values.firstName} ${values.lastName}`, // user display name
          },
          {
            onRequest: () => {
              setLoading(true)
            },
            onSuccess: (ctx) => {
              const data = ctx.data as AuthResponse
              notifications.show({
                title: 'Success',
                message:
                  'Account created successfully. Please check your email to verify your account.',
                color: 'green',
              })
              localStorage.setItem('clockit-verification-email', data.user.email)
              setLoading(false)
              startCountdown()
              navigate({ to: '/auth/email-verification', replace: true })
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
        console.error('Error during sign up:', error)
      }
    })()
  }

  return { fields, form, handleSubmit, loading, isFormValid }
}

export default useSignUpForm
