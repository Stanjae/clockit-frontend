import { CtVerifyStatus } from '#/components'
import { stringSchema, zodObjectSchema } from '#/lib'
import { createFileRoute } from '@tanstack/react-router'

const searchSchema = zodObjectSchema({
  token: stringSchema().nonempty('Token is required'),
  email: stringSchema().nonempty('Email is required'),
})

export const Route = createFileRoute('/auth/_pathlessLayout/verify-status')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { token, email } = Route.useSearch()

  return <CtVerifyStatus token={token} email={email} />
}
