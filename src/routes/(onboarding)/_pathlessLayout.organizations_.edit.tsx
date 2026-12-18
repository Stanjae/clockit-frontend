import { CreateOrganization } from '#/components'
import { stringSchema, zodObjectSchema } from '#/lib'
import { createFileRoute } from '@tanstack/react-router'

const searchSchema = zodObjectSchema({
  id: stringSchema().nonempty('Id is required'),
})

export const Route = createFileRoute(
  '/(onboarding)/_pathlessLayout/organizations_/edit',
)({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useSearch()
  return <CreateOrganization id={id} />
}
