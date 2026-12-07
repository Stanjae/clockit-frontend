import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(onboarding)/_pathlessLayout/organizations/new',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(onboarding)/_pathlessLayout/organizations/new"!</div>
}
