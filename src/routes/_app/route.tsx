import { createFileRoute, Outlet } from '@tanstack/react-router'
import { BaseLayout } from '../-comps'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <BaseLayout>
      <Outlet />
    </BaseLayout>
  )
}
