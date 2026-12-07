import { Paper } from '@mantine/core'
import AuthLayout from './AuthLayout'
import { CtButton } from '#/components/atoms'
import { authClient } from '#/lib'
import { useEffect, useState } from 'react'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ProhibitIcon,
} from '@phosphor-icons/react'
import { useNavigate } from '@tanstack/react-router'

const CtVerifyStatus = ({ token, email }: { token: string; email: string }) => {
  const navigate = useNavigate()
  const [isVerified, setIsVerified] = useState(false)
  const handleContinue = () => {
    if (isVerified) {
      navigate({ to: '/get-started' })
    }
  }

  useEffect(() => {
    const handleTokenVerification = async () => {
      const data = await authClient.verifyEmail({
        query: {
          token,
        },
      })
      setIsVerified(Boolean(data.data?.status))
    }
    if (token) handleTokenVerification()
  }, [token, setIsVerified])

  return (
    <AuthLayout
      header={
        <div className="flex flex-col gap-6 my-auto py-8 max-w-md">
          <div className="space-y-3">
            <h2 className="text-4xl font-semibold text-white">
              Account{' '}
              {isVerified
                ? 'verified. Next up: your organization.'
                : 'not verified'}
            </h2>
            <p className="text-md text-soft-blue text-pretty">
              Your personal Clockit owner account is{' '}
              {isVerified
                ? 'active. You can now create your first organization workspace and choose a plan.'
                : 'not verified. Sorry, you need to verify your email first.'}
            </p>
          </div>
        </div>
      }
      footerText="Workforce management, made effortless."
    >
      <Paper withBorder className="w-full">
        <div className="bg-surface rounded-md p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div className="w-16 h-16 rounded-md bg-primary-light border border-primary/15 flex items-center justify-center">
            {isVerified ? (
              <CheckCircleIcon className="size-8 text-primary" />
            ) : (
              <ProhibitIcon className="size-8 text-error" />
            )}
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-secondary font-semibold text-2xl">
              Your Clockit account is {isVerified ? 'ready' : 'not ready'}
            </h1>
            <p className="font-normal text-sm text-background-3 text-pretty">
              Your email{' '}
              <span className="font-medium text-background-9">{email}</span> has{' '}
              {isVerified
                ? 'been verified. Continue to create your organization workspace.'
                : 'not been verified. Please check your email for the verification link.'}
            </p>
          </div>

          <div>
            <CtButton
              onClick={handleContinue}
              fullWidth
              disabled={!isVerified}
              rightSection={<ArrowRightIcon />}
            >
              Continue to organization setup
            </CtButton>
          </div>
        </div>
      </Paper>
    </AuthLayout>
  )
}

export default CtVerifyStatus
