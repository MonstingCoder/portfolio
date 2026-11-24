import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/about/$')({
  component: RouteComponent,
})

function RouteComponent() {
  const { _splat: slug } = Route.useParams()

  return <div>Hello {`/_app/about/${slug}`}!</div>
}
