import { GetStartedAdmin } from '#/components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(onboarding)/_pathlessLayout/get-started',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <GetStartedAdmin />
}
