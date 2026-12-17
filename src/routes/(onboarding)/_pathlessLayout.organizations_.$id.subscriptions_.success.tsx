import { CtButton, OnboardingLayout } from '#/components'
import { newDayjsWithTimezone, useGetOrganizationPlanDetails } from '#/lib'
import { Badge, Paper } from '@mantine/core'
import { ArrowRightIcon, CheckIcon, SealCheckIcon } from '@phosphor-icons/react'
import {
  createFileRoute,
  useLocation,
  useNavigate,
  useParams,
} from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(onboarding)/_pathlessLayout/organizations_/$id/subscriptions_/success',
)({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = useParams({ strict: false })
  const { data } = useGetOrganizationPlanDetails(
    id as string,
    (data) => data.data,
  )

  const location = useLocation()
  const navigation = useNavigate()

  return (
    <OnboardingLayout
      footerText={
        !location.hash
          ? 'A receipt has been sent to ' + data?.organization.email
          : undefined
      }
    >
      {location.hash ? (
        <Paper
          withBorder
          className="w-full max-w-lg mx-auto py-8 rounded-md p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center justify-between">
            <div className="w-14 h-14 rounded-md bg-accent-0/50 text-accent border border-accent/25 flex items-center justify-center">
              <SealCheckIcon size={32} />
            </div>
            <Badge variant="light">{data?.plan?.name} plan</Badge>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="font-semibold text-lg">
              Your {data?.plan.code === 'FREE' ? 'free' : 'paid'} workspace is
              ready
            </h1>
            <p className="font-body text-sm text-dimmed">
              <strong className="text-secondary font-medium">
                {data?.organization.name}
              </strong>{' '}
              is active on the {data?.plan?.name} plan. You retain full owner
              administrative permissions within your plan&#39;s usage limits.
            </p>
          </div>

          <div className="rounded-md bg-background border border-background-9/15 p-4 flex flex-col gap-3 font-body text-body-sm">
            <span className="font-semibold text-md text-secondary">
              Included usage limits
            </span>
            <div className="flex items-center text-sm justify-between">
              <span className="text-dimmed">Maximum employees</span>
              <span className="font-medium text-secondary tabular-nums">
                {data?.plan?.maxEmployees}
              </span>
            </div>
            <div className="flex items-center text-sm justify-between">
              <span className="text-dimmed">Included employees</span>
              <span className="font-medium text-secondary tabular-nums">
                {data?.plan?.includedEmployees}
              </span>
            </div>
            {Object.entries(data?.plan?.features || {}).map(
              ([key, value], index) => {
                return (
                  value && (
                    <li
                      className="flex text-sm items-center gap-2 justify-between"
                      key={index}
                    >
                      <span className="text-dimmed">
                        {key
                          .replace(/([A-Z])/g, ' $1')
                          .replace(/^./, (str) => str.toUpperCase())}
                      </span>
                      <CheckIcon color="green" size={16} />
                    </li>
                  )
                )
              },
            )}
          </div>

          <div className="flex flex-col gap-3">
            <CtButton
              onClick={() =>
                navigation({
                  to: '/admin-dashboard/$organizationId',
                  params: { organizationId: String(id) },
                })
              }
              rightSection={<ArrowRightIcon size={16} />}
            >
              Continue to workspace
            </CtButton>
          </div>
        </Paper>
      ) : (
        <Paper
          withBorder
          className="w-full max-w-lg mx-auto py-8 rounded-md p-6 sm:p-8 space-y-6"
        >
          <div className="w-16 h-16 rounded-md bg-accent-0 border border-accent/25 flex items-center justify-center">
            <svg
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="18"
                cy="18"
                r="14"
                stroke="#19B88A"
                stroke-width="2.4"
                fill="#FFFFFF"
              ></circle>
              <path
                d="M12.5 18.5L16.2 22.2L24 14.2"
                stroke="#16A34A"
                stroke-width="2.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></path>
            </svg>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="font-semibold text-lg">You&#39;re all set!</h1>
            <p className="font-normal text-sm text-dimmed">
              Your payment was confirmed and your subscription is now active for{' '}
              {data?.organization.name}.
            </p>
          </div>

          <div className="rounded-md bg-background border border-background-9/15 p-4 flex flex-col gap-3 font-body text-body-sm">
            <div className="flex items-center justify-between">
              <span className="text-dimmed">Organization</span>
              <span className="font-medium text-secondary">
                {data?.organization.name}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dimmed">Selected subscription</span>
              <span className="font-medium text-secondary">
                {data?.plan.name}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dimmed">Billing period</span>
              <span className="font-medium text-secondary">
                {newDayjsWithTimezone(
                  data?.organization.timezone as string,
                  data?.subscription?.currentPeriodStart,
                ).format('MMM D, YYYY')}{' '}
                –{' '}
                {newDayjsWithTimezone(
                  data?.organization.timezone as string,
                  data?.subscription?.currentPeriodEnd,
                ).format('MMM D, YYYY')}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-dimmed">Payment reference</p>
              <span className="font-medium truncate text-secondary tabular-nums">
                {data?.paymentReference}
              </span>
            </div>
          </div>

          <CtButton
            onClick={() =>
              navigation({
                to: '.',
                hash: `${data?.plan.code.toLowerCase()}-plan`,
              })
            }
            fullWidth
            size="md"
            rightSection={<ArrowRightIcon />}
          >
            Continue to organization
          </CtButton>
        </Paper>
      )}
    </OnboardingLayout>
  )
}
