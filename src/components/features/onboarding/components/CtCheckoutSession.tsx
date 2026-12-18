import { CtAvatar, CtButton } from '#/components/atoms'
import CtRadioCard from '#/components/atoms/inputs/CtRadioCard'
import { CtButtonNumberInput, CtGoBackNavigation } from '#/components/molecules'
import {
  formatCurrency,
  useCountdown,
  useCtNavBlocker,
  useGetSubscriptionPlanById,
  useInitializePayment,
} from '#/lib'
import { useCtStore } from '#/lib/store'
import { Divider, Paper, Radio, Stack } from '@mantine/core'
import { useCounter } from '@mantine/hooks'
import { LockIcon, type Icon } from '@phosphor-icons/react'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

type PaymentOption = {
  label: string
  value: string
  description: string
  image?: string
  logo?: Icon
}

const CtCheckoutSession = () => {
  const [paymentOption, setPaymentOption] = useState('paystack')
  const { currentOrganization, checkoutInfo } = useCtStore()
  const { secondsRemaining } = useCountdown({
    storageKey: 'clockit-checkout-countdown',
    defaultSeconds: 10 * 60,
  })

  const { data: subscriptionPlan } = useGetSubscriptionPlanById(
    checkoutInfo?.planId as string,
  )

  const navigate = useNavigate()
  const isFreePlan = subscriptionPlan?.data?.code === 'FREE'

  const initializePaymentMutation = useInitializePayment()

  const [addonValue, { increment, decrement }] = useCounter(0, {
    min: 0,
    max: subscriptionPlan?.data?.maxEmployees,
  })
  useCtNavBlocker(secondsRemaining > 0, '/subscriptions/success')

  const paymentOptions: PaymentOption[] = [
    {
      label: 'Paystack',
      value: 'paystack',
      description: 'Seamless payments with Paystack',
      image: '/images/svg/paystack.svg',
    },
  ]

  const totalAmount =
    checkoutInfo?.billingType === 'monthly'
      ? Number(subscriptionPlan?.data?.amount) / 100
      : (Number(subscriptionPlan?.data?.amount) / 100) * 12 * 0.8

  const totalVAT = totalAmount ? totalAmount * 0.075 : 0

  const addonTotal =
    (addonValue * Number(subscriptionPlan?.data?.extraEmployeeAmount)) / 100

  const grandTotal = Number(totalAmount) + totalVAT + addonTotal

  const handleCheckout = async () => {
    try {
      const response = await initializePaymentMutation.mutateAsync({
        checkoutKey: checkoutInfo?.checkoutKey as string,
        extraEmployeeCount: addonValue,
        paymentMethod: isFreePlan ? 'wallet' : paymentOption,
      })
      if (response.data.paymentMethod === 'wallet') {
        navigate({
          to: '/organizations/$id/subscriptions/success',
          params: { id: String(currentOrganization?.id) },
          replace: true,
        })
      }
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <section className="w-full max-w-6xl mx-auto space-y-10">
      <div>
        <CtGoBackNavigation label="Go Back" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
        {/* left section */}
        <Paper
          withBorder
          className="lg:col-span-7 rounded-md p-6 sm:p-8 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-1">
            <h1 className="font-bold text-3xl text-secondary">
              Complete your subscription
            </h1>
            <p className="font-normal text-sm text-dimmed">
              Authorize payment through our secure hosted checkout provider.
              Clockit never stores raw card details.
            </p>
          </div>

          <Divider my="sm" label="Addons" labelPosition="center" />
          <div className="flex items-center bg-background gap-3 p-3 rounded-md border border-background-9/15">
            <CtAvatar
              src={currentOrganization?.logo}
              name={currentOrganization?.name ?? ''}
              size="lg"
            />
            <div className="flex flex-col">
              <span className="font-label text-md text-secondary">
                {currentOrganization?.name}
              </span>
              <div className="flex items-center gap-3">
                <span className="font-body text-xs text-dimmed">
                  Addon: (
                  {formatCurrency(
                    String(
                      Number(subscriptionPlan?.data?.extraEmployeeAmount) / 100,
                    ),
                  )}{' '}
                  per Employee)
                </span>{' '}
                <CtButtonNumberInput
                  size="sm"
                  miw={40}
                  disabled={isFreePlan}
                  value={addonValue}
                  increment={increment}
                  decrement={decrement}
                />
                <span className="font-body text-xs text-dimmed">
                  Max: {subscriptionPlan?.data?.maxEmployees}
                </span>
              </div>
            </div>
          </div>

          {!isFreePlan && (
            <Divider my="sm" label="Payment Options" labelPosition="center" />
          )}

          {!isFreePlan && (
            <Radio.Group value={paymentOption} onChange={setPaymentOption}>
              <Stack pt="md" gap="xs">
                {paymentOptions.map((option) => (
                  <CtRadioCard
                    key={option.value}
                    value={option.value}
                    label={option.label}
                    description={option.description}
                    image={option.image}
                  />
                ))}
              </Stack>
            </Radio.Group>
          )}

          <div className="flex flex-col gap-3 mt-2">
            <CtButton
              disabled={
                subscriptionPlan?.data?.code !== 'FREE' ? !paymentOption : false
              }
              onClick={handleCheckout}
              size="md"
              loading={initializePaymentMutation.isPending}
              leftSection={<LockIcon />}
            >
              {isFreePlan
                ? 'Subscribe to Free Plan'
                : 'Proceed to secure payment'}{' '}
              ({Math.floor(secondsRemaining / 60)}:
              {String(secondsRemaining % 60).padStart(2, '0')})
            </CtButton>
            {!isFreePlan && (
              <p className="text-xs text-dimmed text-center">
                Encrypted 256-bit TLS checkout · Cancel or change plan anytime
              </p>
            )}
          </div>
        </Paper>

        <Paper
          withBorder
          className="lg:col-span-5 rounded-md p-6 sm:p-8 flex flex-col gap-5"
        >
          <h2 className="font-medium text-xl text-secondary">Order summary</h2>

          <div className="flex items-center bg-background gap-3 p-3 rounded-md border border-background-9/15">
            <CtAvatar
              src={currentOrganization?.logo}
              name={currentOrganization?.name ?? ''}
            />
            <div className="flex flex-col">
              <span className="font-label text-md text-secondary">
                {currentOrganization?.name}
              </span>
              <span className="font-body text-xs text-dimmed">
                Organization workspace
              </span>
            </div>
          </div>

          <Divider my="md" />

          <div className="flex flex-col gap-3 font-body text-sm">
            <div className="flex items-center justify-between">
              <span className="text-dimmed">Selected plan</span>
              <span className="font-medium text-on-surface">
                {subscriptionPlan?.data?.name} Plan
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dimmed">Billing cycle</span>
              <span className="font-medium text-on-surface">
                {checkoutInfo?.billingType}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dimmed">
                No. of Employees Included in plan
              </span>
              <span className="font-medium text-on-surface">
                {subscriptionPlan?.data?.includedEmployees}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dimmed">Plan price</span>
              <span className="font-medium text-on-surface tabular-nums">
                {formatCurrency(String(Number(totalAmount)))}
              </span>
            </div>
            {subscriptionPlan?.data.code !== 'FREE' && (
              <div className="flex items-center justify-between">
                <span className="text-dimmed">Estimated VAT (7.5%)</span>
                <span className="font-medium text-on-surface tabular-nums">
                  {formatCurrency(String(totalVAT))}
                </span>
              </div>
            )}
            {subscriptionPlan?.data.code !== 'FREE' && addonValue > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-dimmed">
                  Addon price ({addonValue} X{' '}
                  {formatCurrency(
                    String(
                      Number(subscriptionPlan?.data?.extraEmployeeAmount) / 100,
                    ),
                  )}
                  )
                </span>
                <span className="font-medium text-on-surface tabular-nums">
                  {formatCurrency(String(addonTotal))}
                </span>
              </div>
            )}
          </div>

          <Divider my="md" />

          <div className=" flex items-center justify-between">
            <span className="font-medium text-md text-secondary">
              Total due today
            </span>
            <span className="font-semibold text-md text-on-surface tabular-nums">
              {formatCurrency(String(grandTotal))}
            </span>
          </div>
        </Paper>
      </div>
    </section>
  )
}

export default CtCheckoutSession
