import { CtVerifyEmail } from '#/components'
import { documentHelper } from '#/lib'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/_pathlessLayout/email-verification')({
  component: RouteComponent,
  head:()=> documentHelper({
    content: 'Verify your email to continue — Clockit',
    name: 'description',
    title: 'Verify your email to continue — Clockit',
  })
})

function RouteComponent() {
  return <CtVerifyEmail/>
}
