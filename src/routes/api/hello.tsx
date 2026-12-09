import * as v from 'valibot'

import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

const ReqSchema = v.object({
  message: v.pipe(
    v.string('req harus berupa string'),
    v.minLength(3, 'req minimal 3 karakter'),
  ),
})
type Req = v.InferOutput<typeof ReqSchema>

export const Route = createFileRoute('/api/hello')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        console.log(`req masuk: ${request}`)
        return Response.json(v.parse(ReqSchema, await request.json()))
      },
    },
  },

  component: RouteComponent,
})

function RouteComponent() {
  const [input, setInput] = useState('')
  const [res, setRes] = useState<Req>()

  return (
    <>
      <form
        onSubmit={async (e) => {
          e.preventDefault()

          const req = await fetch('/api/hello', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: input }),
          })
          if (!req.ok) throw new Error(`request error: ${req.status}`)

          setRes(await req.json())
          setInput('')
        }}
      >
        <input
          className="input mt-5"
          placeholder="Type here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </form>
      <p className="mt-5">response: {res?.message}</p>
    </>
  )
}
