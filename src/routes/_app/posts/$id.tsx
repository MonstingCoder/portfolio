import * as v from 'valibot'

import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/posts/$id')({
  component: RouteComponent,
  params: {
    parse: (params) =>
      v.parse(v.object({ id: v.pipe(v.string(), v.toNumber()) }), params),
  },
})

function RouteComponent() {
  const { id } = Route.useParams()
  return <div>Hello from posts/{id}!</div>
}
