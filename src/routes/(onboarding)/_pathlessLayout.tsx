import { handleAuthenticatedRoutesMiddleware } from '#/lib/utils/middleware.ts'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/(onboarding)/_pathlessLayout')({
  beforeLoad: async () => {
    await handleAuthenticatedRoutesMiddleware()
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <Outlet />
    </>
  )
}
