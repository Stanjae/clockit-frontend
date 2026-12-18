import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin-dashboard/$organizationId/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin-dashboard/$organizationId/"!</div>
}
