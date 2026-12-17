import { useCtStore } from '#/lib/store'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/admin-dashboard/')({
  beforeLoad: () => {
    return redirect({
      to: '/admin-dashboard/$organizationId',
      params: {
        organizationId: useCtStore.getState().currentOrganization?.id as string,
      },
    })
  },
})
