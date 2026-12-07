import * as v from 'valibot'

import { clearPosts, createPost, getPosts } from '#/server/posts'
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/_app/posts/')({
  component: RouteComponent,
  validateSearch: v.object({
    page: v.optional(v.number()),
  }),

  loader: async () => await getPosts(),
  pendingComponent: () => <p>Loading...</p>,
  errorComponent: ({ error }) => {
    if (!v.is(v.instance(Error), error)) {
      return <p>Something went wrong...</p>
    }

    return <p>Error: {error.message}</p>
  },
})

function RouteComponent() {
  const posts = Route.useLoaderData()
  const router = useRouter()

  const { page } = Route.useSearch()
  const [titleIn, setTitleIn] = useState('')

  const table = !!posts.length && (
    <table className="table mt-2">
      <thead>
        <tr>
          <th>Id</th>
          <th>Title</th>
        </tr>
      </thead>
      <tbody>
        {posts.map(({ id, title }) => (
          <tr key={id}>
            <td>{id}.</td>
            <td>{title}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )

  return (
    <>
      <div>Hello from posts{page ? `?page=${page}` : ''}!</div>

      <div className="flex gap-1.5 mt-2">
        <form
          onSubmit={async (e) => {
            e.preventDefault()

            await createPost({ data: { title: titleIn } })
            setTitleIn('')
            router.invalidate()
          }}
        >
          <input
            placeholder="Type title here..."
            className="input"
            value={titleIn}

            onChange={(e) => setTitleIn(e.target.value)}
          />
        </form>
        <button
          className="btn btn-info"
          onClick={() => {
            clearPosts()
            router.invalidate()
          }}
        >
          Clear table
        </button>
      </div>

      {table}
    </>
  )
}
