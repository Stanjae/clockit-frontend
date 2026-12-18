import { CtButton } from '#/components/atoms'
import { CtFloatingIndicator } from '#/components/molecules/tabs'
import { authClient, formatCurrency, useCountdown, type CtSubscriptionPlanData } from '#/lib'
import {
  useGetSubscriptionPlans,
  useValidatePlan,
} from '#/lib/api/services/subscription'
import { useCtStore } from '#/lib/store'
import { Divider } from '@mantine/core'
import { CheckCircleIcon } from '@phosphor-icons/react'
import { useNavigate, useParams } from '@tanstack/react-router'
import { useState } from 'react'

const CtSubscriptionPlan = () => {
  const { id } = useParams({ strict: false })
  const [billingType, setBillingType] = useState('monthly')
  const { data } = authClient.useSession()
  const { setCheckoutKey } = useCtStore()
  const navigate = useNavigate()

   const { startCountdown } = useCountdown({
      storageKey: 'clockit-checkout-countdown',
      defaultSeconds: 10 * 60,
    })
  const billingTypes = [
    {
      label: 'Monthly Billing',
      value: 'monthly',
    },
    {
      label: 'Yearly Billing (save 20%)',
      value: 'yearly',
    },
  ]
  const { data: subscriptionPlans } = useGetSubscriptionPlans(data?.user.id)
  const { mutateAsync: validatePlan, isPending } = useValidatePlan()

  const handleSelectPlan = async (plan: CtSubscriptionPlanData) => {
    if (!data?.session) return navigate({ to: '/auth/login' })
    try {
      const response = await validatePlan({
        code: plan.code,
        billingCycle: billingType,
        organizationId: String(id),
      })
      setCheckoutKey(response.data.checkoutKey, plan.id, billingType)
      startCountdown()
      navigate({ to:'/organizations/$id/checkout', params: {id: id as string } })
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <main className="w-full max-w-6xl mx-auto flex flex-col gap-10 py-4">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h1 className="text-secondary text-3xl font-semibold">
            Choose the right plan for your organization
          </h1>
          <p className="text-sm text-dimmed">
            Start free or unlock more capacity as your organization grows.
            Subscriptions apply per organization.
          </p>
        </div>

        <div>
          <CtFloatingIndicator
            setSelectedItem={setBillingType}
            data={billingTypes}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {subscriptionPlans?.data
            ?.filter((item) => item.isPublic)
            .map((item) => {
              const billingAmount =
                billingType === 'monthly' ? item.amount : item.amount * 12 * 0.8
              return (
                <div
                  key={item.id}
                  className="p-6 bg-white shadow-2xs border border-background-3/20 sm:p-8 rounded-md flex flex-col justify-between"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-secondary text-base font-medium">
                        {item.name}
                      </span>
                      {/* <span className="font-label text-label-md text-on-success-light bg-success-light px-space-2 py-space-1 rounded-sm">
                      Full Admin Permissions
                    </span> */}
                    </div>
                    <div className="flex items-baseline gap-space-1">
                      <span className="font-bold text-3xl tabular-nums">
                        {formatCurrency(String(billingAmount / 100))}
                      </span>
                      <span className="text-sm text-dimmed">
                        /
                        {item.code === 'FREE'
                          ? 'forever'
                          : billingType === 'monthly'
                            ? 'month'
                            : 'year'}
                      </span>
                    </div>
                    <p className="text-sm text-dimmed">{item.description}</p>

                    <Divider
                      my={'xs'}
                      label="Usage & Capabilities"
                      labelPosition="center"
                    />

                    <div className="flex flex-col gap-3">
                      <ul className="flex flex-col gap-2 mb-3">
                        <li className="flex items-center gap-2">
                          <CheckCircleIcon color="green" size={16} />
                          <span className="text-dimmed text-sm">
                            Up to {item.maxEmployees} max employees
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircleIcon color="green" size={16} />
                          <span className="text-dimmed text-sm">
                            extra employee (
                            {formatCurrency(
                              String(item.extraEmployeeAmount / 100),
                            )}{' '}
                            per employee)
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircleIcon color="green" size={16} />
                          <span className="text-dimmed text-sm">
                            {item.includedEmployees} employees included in this
                            plan
                          </span>
                        </li>
                        {Object.entries(item.features || {}).map(
                          ([key, value], index) => {
                            return (
                              value && (
                                <li
                                  className="flex items-center gap-2"
                                  key={index}
                                >
                                  <CheckCircleIcon color="green" size={16} />
                                  <span className="text-dimmed text-sm">
                                    {key
                                      .replace(/([A-Z])/g, ' $1')
                                      .replace(/^./, (str) =>
                                        str.toUpperCase(),
                                      )}
                                  </span>
                                </li>
                              )
                            )
                          },
                        )}
                      </ul>
                    </div>
                  </div>

                  <CtButton
                    onClick={() => handleSelectPlan(item)}
                    loading={isPending}
                    fullWidth
                    disabled={item.code === 'FREE' && item.hasActiveSubscription}
                    variant="outline"
                    size="md"
                  >
                    {item.code === 'FREE' ? item.hasActiveSubscription ? 'Already subscribed' : 'Start free' : 'Select plan'}
                  </CtButton>
                </div>
              )
            })}
        </div>
      </div>
    </main>
  )
}

export default CtSubscriptionPlan
/*

      <!-- PlanComparisonTable -->
      <section className="bg-surface border border-border rounded-md overflow-hidden">
        <div className="p-space-6 border-b border-border">
          <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-on-surface">Compare plan limits &amp; permissions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background border-b border-border">
                <th className="py-space-3 px-space-6 font-label text-label-md text-on-surface-muted">Capability</th>
                <th className="py-space-3 px-space-6 font-label text-label-md text-on-surface">Free</th>
                <th className="py-space-3 px-space-6 font-label text-label-md text-primary">Growth</th>
                <th className="py-space-3 px-space-6 font-label text-label-md text-on-surface">Scale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-body text-body-sm text-on-surface">
              <tr>
                <td className="py-space-3 px-space-6 font-medium">Owner administrative permissions</td>
                <td className="py-space-3 px-space-6 text-on-success-light">Full access</td>
                <td className="py-space-3 px-space-6 text-on-success-light">Full access</td>
                <td className="py-space-3 px-space-6 text-on-success-light">Full access</td>
              </tr>
              <tr>
                <td className="py-space-3 px-space-6 font-medium">Maximum employees</td>
                <td className="py-space-3 px-space-6 tabular-nums">10</td>
                <td className="py-space-3 px-space-6 tabular-nums">100</td>
                <td className="py-space-3 px-space-6">Unlimited</td>
              </tr>
              <tr>
                <td className="py-space-3 px-space-6 font-medium">Maximum administrators</td>
                <td className="py-space-3 px-space-6 tabular-nums">2</td>
                <td className="py-space-3 px-space-6 tabular-nums">10</td>
                <td className="py-space-3 px-space-6">Unlimited</td>
              </tr>
              <tr>
                <td className="py-space-3 px-space-6 font-medium">Attendance history retention</td>
                <td className="py-space-3 px-space-6">30 days</td>
                <td className="py-space-3 px-space-6">1 year</td>
                <td className="py-space-3 px-space-6">Unlimited</td>
              </tr>
              <tr>
                <td className="py-space-3 px-space-6 font-medium">Reporting &amp; exports</td>
                <td className="py-space-3 px-space-6">Basic</td>
                <td className="py-space-3 px-space-6">Advanced CSV/PDF</td>
                <td className="py-space-3 px-space-6">Custom &amp; Audit</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>

    <footer className="w-full max-w-6xl mx-auto flex items-center justify-center text-on-surface-muted pt-space-6">
      <span data-design-text-token="body-sm" className="font-body text-body-sm">All prices in Nigerian Naira (₦). You can upgrade or change plans anytime.</span>
    </footer>
  </div>


</body></html> */
