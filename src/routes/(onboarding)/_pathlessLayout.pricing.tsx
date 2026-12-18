import { CtSubscriptionPlan, OnboardingLayout } from '#/components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(onboarding)/_pathlessLayout/pricing')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <OnboardingLayout>
      <CtSubscriptionPlan />
    </OnboardingLayout>
  )
}
