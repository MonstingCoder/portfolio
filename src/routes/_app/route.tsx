import { createFileRoute, Outlet } from '@tanstack/react-router'
import { GoHome, TogTheme } from '../-comps'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="px-3 py-1.5">
      <header className="w-fit mx-auto mb-1.5">
        <TogTheme />
      </header>

      <Outlet />

      <footer className="w-fit mx-auto mt-5">
        <GoHome />
      </footer>
    </div>
  )
}
