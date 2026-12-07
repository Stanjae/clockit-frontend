import { Alert, Paper } from '@mantine/core'
import AuthLayout from './AuthLayout'
import { CheckCircleIcon } from '@phosphor-icons/react'
import { CtButton } from '#/components/atoms'
import { Link } from '@tanstack/react-router'
import { authClient, useCountdown } from '#/lib'

const CtVerifyEmail = () => {
  const { secondsRemaining, isRunning, startCountdown, resetCountdown } =
    useCountdown({
      storageKey: 'clockit-verification-countdown',
      defaultSeconds: 45,
    })
  const email = localStorage.getItem('clockit-verification-email')

  const handleResend = async () => {
    try {
      await authClient.sendVerificationEmail(
        {
          email: email || 'user@email.com',
          callbackURL: '/', // The redirect URL after verification
        },
        {
          onSuccess: () => {
            resetCountdown()
            startCountdown()
          },
        },
      )
    } catch (error) {
      console.error('Failed to resend verification email:', error)
    }
  }
  return (
    <AuthLayout
      header={
        <div className="flex flex-col gap-6 my-auto py-8 max-w-md">
          <div className="space-y-3">
            <h2 className="text-4xl font-semibold text-white">
              Confirm your owner email address.
            </h2>
            <p className="text-md text-soft-blue text-pretty">
              We verify your email before unlocking organization setup so your
              account ownership and billing notices stay protected.
            </p>
          </div>
        </div>
      }
      footerText="Workforce management, made effortless."
    >
      <Paper withBorder className="w-full">
        <div className="bg-surface rounded-md p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div className="w-16 h-16 rounded-md bg-primary-light border border-primary/15 flex items-center justify-center">
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="8"
                width="28"
                height="20"
                rx="4"
                stroke="#2457D6"
                strokeWidth="2.2"
                fill="#FFFFFF"
              ></rect>
              <path
                d="M5 10L18 19.5L31 10"
                stroke="#2457D6"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <circle cx="28" cy="10" r="5" fill="#19B88A"></circle>
            </svg>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-secondary font-semibold text-2xl">
              Verify your email to continue
            </h1>
            <p className="font-normal text-sm text-background-3 text-pretty">
              We&#39;ve sent a verification link to{' '}
              <span className="font-medium text-on-surface">
                {email
                  ? `${email[0]}***${email.split('@')[1]}`
                  : 't***@koraops.ng'}
              </span>
              . Click the link in your email to activate your Clockit account
              and create your first organization.
            </p>
          </div>

          <Alert icon={<CheckCircleIcon size={20} />} color="green" radius="md">
            Verification email sent. Check your inbox or spam folder.
          </Alert>

          <div className="flex flex-col gap-3">
            <CtButton
              onClick={handleResend}
              disabled={isRunning}
              color="gray"
              fullWidth
              variant="outline"
            >
              Resend verification email (
              {secondsRemaining > 0 ? secondsRemaining : '0'}s)
            </CtButton>

            <div className="flex items-center justify-between mt-2">
              <Link
                to="/auth/signup"
                className="text-xs text-primary hover:text-primary-hover"
              >
                Change email address
              </Link>
            </div>
          </div>
        </div>
      </Paper>
    </AuthLayout>
  )
}

export default CtVerifyEmail
