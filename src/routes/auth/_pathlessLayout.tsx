import { handleAuthMiddleware } from '#/lib'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/_pathlessLayout')({
  component: RouteComponent,
  beforeLoad: async () => {
    await handleAuthMiddleware()
  }
})

function RouteComponent() {
  return (
    <>
      <Outlet />
    </>
  )
}
