import { CtCheckoutSession, OnboardingLayout } from '#/components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(onboarding)/_pathlessLayout/organizations_/$id/checkout',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <OnboardingLayout>
      <CtCheckoutSession />
    </OnboardingLayout>
  )
}
