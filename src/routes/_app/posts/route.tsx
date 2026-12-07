import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/posts')({
  component: RouteComponent,
})

const ID = 67
const PAGE = ID
const PAGE2 = 5
const PAGE3 = 10

function RouteComponent() {
  return (
    <>
      <div>Hello from posts layout!</div>
      <Link from={Route.fullPath} to=".">
        To posts
      </Link>
      <br />
      <Link from={Route.fullPath} to="$id" params={{ id: ID }}>
        To posts/{ID}
      </Link>
      <br />
      <Link from={Route.fullPath} to="." search={{ page: PAGE }}>
        To posts?page={PAGE}
      </Link>
      <br />
      <Link from={Route.fullPath} to="." search={{ page: PAGE2 }}>
        To posts?page={PAGE2}
      </Link>
      <br />
      <Link from={Route.fullPath} to="." search={{ page: PAGE3 }}>
        To posts?page={PAGE3}
      </Link>

      <div className="mt-5">
        <Outlet />
      </div>
    </>
  )
}
