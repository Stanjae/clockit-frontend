import { CreateOrganization } from '#/components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(onboarding)/_pathlessLayout/organizations_/new',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <CreateOrganization />
}
