import { CtLogin } from '#/components'
import { documentHelper } from '#/lib'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/_pathlessLayout/login')({
  component: RouteComponent,
  head: () => documentHelper({
    title: 'Login - Clockit',
    content: 'Login page for Clockit',
    name: 'description'
  })
})

function RouteComponent() {
  return <CtLogin/>
}
