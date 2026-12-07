import { handleAuthenticatedRoutesMiddleware } from '#/lib'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/(onboarding)/_pathlessLayout')({
  component: RouteComponent,
  beforeLoad: async () => {
    await handleAuthenticatedRoutesMiddleware()
  }
})

function RouteComponent() {
  return (
    <>
      <Outlet />
    </>
  )
}
