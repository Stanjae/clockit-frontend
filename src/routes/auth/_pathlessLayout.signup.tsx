import { CtSignup } from '#/components'
import { documentHelper } from '#/lib'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/_pathlessLayout/signup')({
  component: RouteComponent,
  head: () => documentHelper({
    title: 'Signup - Clockit',
    content: 'Signup page for Clockit',
    name: 'description'
  })
})

function RouteComponent() {
  return <CtSignup/>
}
