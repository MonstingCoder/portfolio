import { createFileRoute } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  LuAtSign,
  LuBird,
  LuCheck,
  LuCircleUserRound,
  LuClock3,
  LuMessageCircle,
  LuPencil,
  LuSend,
  LuTrash2,
  LuX,
} from 'react-icons/lu'

export const Route = createFileRoute('/app/chirper')({
  component: RouteComponent,
})

const MAX_CHIRP_LENGTH = 255

type Chirp = {
  id: string
  author: string
  body: string
  createdAt: number
}

function RouteComponent() {
  const [chirps, setChirps] = useState<Chirp[]>([])
  const [author, setAuthor] = useState('Varza')
  const [body, setBody] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const composerRef = useRef<HTMLTextAreaElement>(null)

  function resetComposer() {
    setBody('')
    setEditingId(null)
    setError('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedBody = body.trim()
    const trimmedAuthor = author.trim()

    if (!trimmedAuthor) {
      setError('Add a display name before you chirp.')
      return
    }
    if (!trimmedBody) {
      setError('Write something before you chirp.')
      return
    }
    if (trimmedBody.length > MAX_CHIRP_LENGTH) {
      setError(`A chirp can be up to ${MAX_CHIRP_LENGTH} characters.`)
      return
    }

    if (editingId) {
      setChirps((current) =>
        current.map((chirp) =>
          chirp.id === editingId
            ? { ...chirp, author: trimmedAuthor, body: trimmedBody }
            : chirp,
        ),
      )
    } else {
      setChirps((current) => [
        {
          id: crypto.randomUUID(),
          author: trimmedAuthor,
          body: trimmedBody,
          createdAt: Date.now(),
        },
        ...current,
      ])
    }

    resetComposer()
  }

  function startEditing(chirp: Chirp) {
    setAuthor(chirp.author)
    setBody(chirp.body)
    setEditingId(chirp.id)
    setError('')
    composerRef.current?.focus()
  }

  function deleteChirp(id: string) {
    setChirps((current) => current.filter((chirp) => chirp.id !== id))
    if (editingId === id) resetComposer()
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-content">
            <LuBird aria-hidden="true" className="size-6" />
          </div>
          <div>
            <p className="text-sm text-base-content/60">
              A little space to share
            </p>
            <h1 className="text-2xl font-bold tracking-tight">Chirper</h1>
          </div>
        </div>
        <span className="badge badge-outline gap-1.5">
          <LuClock3 aria-hidden="true" />
          Session only
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,.7fr)]">
        <section aria-labelledby="chirp-feed-title" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold" id="chirp-feed-title">
              Your feed
            </h2>
            <span className="badge badge-ghost">
              {chirps.length} {chirps.length === 1 ? 'chirp' : 'chirps'}
            </span>
          </div>

          {chirps.length === 0 ? (
            <div className="card border border-dashed border-base-300 bg-base-100">
              <div className="card-body items-center py-12 text-center">
                <div className="mb-2 grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
                  <LuMessageCircle aria-hidden="true" className="size-6" />
                </div>
                <h3 className="font-semibold">Nothing here yet</h3>
                <p className="max-w-sm text-sm leading-6 text-base-content/60">
                  Share a thought in the composer and your first chirp will show
                  up here.
                </p>
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {chirps.map((chirp) => (
                <li key={chirp.id}>
                  <article className="card border border-base-300 bg-base-100 shadow-sm">
                    <div className="card-body gap-3 p-4 sm:p-5">
                      <div className="flex items-start gap-3">
                        <div className="avatar placeholder">
                          <div className="size-10 rounded-full bg-secondary text-secondary-content">
                            <LuCircleUserRound
                              aria-hidden="true"
                              className="size-5"
                            />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <h3 className="font-semibold">{chirp.author}</h3>
                            <span className="inline-flex items-center gap-1 text-xs text-base-content/50">
                              <LuAtSign aria-hidden="true" className="size-3" />
                              {chirp.author.toLowerCase().replace(/\s+/g, '')}
                            </span>
                            <time
                              className="text-xs text-base-content/50"
                              dateTime={new Date(chirp.createdAt).toISOString()}
                            >
                              · {new Date(chirp.createdAt).toLocaleString()}
                            </time>
                          </div>
                          <p className="mb-0 mt-2 whitespace-pre-wrap break-words leading-6">
                            {chirp.body}
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2 border-t border-base-200 pt-3">
                        <button
                          aria-label={`Edit chirp by ${chirp.author}`}
                          className="btn btn-ghost btn-xs"
                          onClick={() => startEditing(chirp)}
                          type="button"
                        >
                          <LuPencil aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          aria-label={`Delete chirp by ${chirp.author}`}
                          className="btn btn-ghost btn-xs text-error"
                          onClick={() => deleteChirp(chirp.id)}
                          type="button"
                        >
                          <LuTrash2 aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside>
          <form
            className="card border border-base-300 bg-base-100 shadow-sm lg:sticky lg:top-28"
            onSubmit={handleSubmit}
          >
            <div className="card-body gap-4">
              <div>
                <h2 className="card-title">
                  {editingId ? 'Edit your chirp' : 'What’s happening?'}
                </h2>
                <p className="mt-1 text-sm text-base-content/60">
                  Keep it short and make it yours.
                </p>
              </div>

              <label className="form-control">
                <span className="label-text mb-2 text-sm font-medium">
                  Display name
                </span>
                <input
                  className="input input-bordered"
                  maxLength={40}
                  onChange={(event) => setAuthor(event.target.value)}
                  placeholder="Your name"
                  value={author}
                />
              </label>

              <label className="form-control">
                <span className="label-text mb-2 text-sm font-medium">
                  Your chirp
                </span>
                <textarea
                  className="textarea textarea-bordered min-h-32 resize-y"
                  maxLength={MAX_CHIRP_LENGTH}
                  onChange={(event) => {
                    setBody(event.target.value)
                    if (error) setError('')
                  }}
                  placeholder="Share a thought..."
                  ref={composerRef}
                  value={body}
                />
                <span className="mt-1 text-right text-xs text-base-content/50">
                  {body.length}/{MAX_CHIRP_LENGTH}
                </span>
              </label>

              {error && (
                <p
                  className="flex items-center gap-2 text-sm text-error"
                  role="alert"
                >
                  <LuX aria-hidden="true" />
                  {error}
                </p>
              )}

              <div className="flex gap-2">
                <button
                  className="btn btn-primary flex-1"
                  disabled={!body.trim() || !author.trim()}
                  type="submit"
                >
                  {editingId ? (
                    <>
                      <LuCheck aria-hidden="true" />
                      Save changes
                    </>
                  ) : (
                    <>
                      <LuSend aria-hidden="true" />
                      Chirp
                    </>
                  )}
                </button>
                {editingId && (
                  <button
                    className="btn btn-ghost"
                    onClick={resetComposer}
                    type="button"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>

          <div className="alert alert-info mt-4 items-start text-sm">
            <LuClock3 aria-hidden="true" className="mt-0.5" />
            <span>
              Chirps only live on this page. Navigating away, refreshing, or
              closing the tab clears the feed.
            </span>
          </div>
        </aside>
      </div>
    </div>
  )
}
