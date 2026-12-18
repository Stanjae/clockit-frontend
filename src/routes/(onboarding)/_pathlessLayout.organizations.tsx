import { FetchOrganizations } from '#/components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(onboarding)/_pathlessLayout/organizations',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <FetchOrganizations/>
}
