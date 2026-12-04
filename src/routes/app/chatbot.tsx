import * as v from 'valibot'

import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  LuBot,
  LuCircleAlert,
  LuLoaderCircle,
  LuMessageSquare,
  LuSend,
  LuSparkles,
  LuTrash2,
  LuUserRound,
} from 'react-icons/lu'

const messageSchema = v.object({
  role: v.picklist(['user', 'assistant']),
  content: v.pipe(v.string(), v.trim(), v.minLength(1), v.maxLength(4000)),
})

const chatInputSchema = v.object({
  messages: v.pipe(v.array(messageSchema), v.minLength(1), v.maxLength(20)),
})

const claudeResponseSchema = v.object({
  content: v.array(
    v.object({
      type: v.string(),
      text: v.optional(v.string()),
    }),
  ),
})

type ChatMessage = v.InferOutput<typeof messageSchema>

const sendToClaude = createServerFn({ method: 'POST' })
  .validator((input: unknown) => v.parse(chatInputSchema, input))
  .handler(async ({ data }) => {
    const apiKey = process.env.CLAUDE_SECRET_KEY
    if (!apiKey) {
      throw new Error(
        'Claude is not configured yet. Add CLAUDE_SECRET_KEY to the server environment and restart the app.',
      )
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
        max_tokens: 1024,
        system:
          'You are a helpful, clear, and friendly assistant. Answer concisely unless the user asks for detail.',
        messages: data.messages,
      }),
    })

    if (!response.ok) {
      throw new Error(
        `Claude API returned status ${response.status}. Check the server API key, model access, and account billing.`,
      )
    }

    const parsedResponse = v.safeParse(
      claudeResponseSchema,
      await response.json(),
    )
    if (!parsedResponse.success) {
      throw new Error('Claude returned an unexpected response. Please retry.')
    }

    const reply = parsedResponse.output.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text ?? '')
      .join('')
      .trim()

    if (!reply) {
      throw new Error('Claude returned an empty response. Please try again.')
    }

    return reply
  })

export const Route = createFileRoute('/app/chatbot')({
  component: RouteComponent,
})

function RouteComponent() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const content = input.trim()
    if (!content || isSending) return

    const userMessage: ChatMessage = { role: 'user', content }
    const nextMessages = [...messages, userMessage].slice(-20)
    setMessages((current) => [...current, userMessage])
    setInput('')
    setError('')
    setIsSending(true)

    try {
      const reply = await sendToClaude({ data: { messages: nextMessages } })
      setMessages((current) => [
        ...current,
        { role: 'assistant', content: reply },
      ])
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'The request failed. Please try again.',
      )
    } finally {
      setIsSending(false)
    }
  }

  function clearConversation() {
    if (isSending) return
    setMessages([])
    setError('')
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-content">
            <LuBot aria-hidden="true" className="size-6" />
          </div>
          <div>
            <p className="text-sm text-base-content/60">AI assistant</p>
            <h1 className="text-2xl font-bold tracking-tight">
              Chat with Claude
            </h1>
          </div>
        </div>
        <button
          className="btn btn-ghost btn-sm"
          disabled={!messages.length || isSending}
          onClick={clearConversation}
          type="button"
        >
          <LuTrash2 aria-hidden="true" />
          Clear chat
        </button>
      </div>

      <div className="grid min-h-[65vh] overflow-hidden rounded-3xl border border-base-300 bg-base-200/50 shadow-sm lg:grid-cols-[minmax(0,1fr)_16rem]">
        <section
          aria-label="Conversation"
          aria-live="polite"
          className="flex min-h-[65vh] flex-col bg-base-100"
        >
          <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-7">
            {messages.length === 0 ? (
              <div className="grid min-h-[48vh] place-content-center justify-items-center text-center">
                <div className="mb-4 grid size-16 place-items-center rounded-full bg-primary/10 text-primary">
                  <LuSparkles aria-hidden="true" className="size-7" />
                </div>
                <h2 className="text-xl font-semibold">What can I help with?</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-base-content/60">
                  Ask a question, explore an idea, or get help thinking through
                  a problem.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {[
                    'Explain a tricky concept',
                    'Help me brainstorm',
                    'Review a piece of code',
                  ].map((suggestion) => (
                    <button
                      className="btn btn-outline btn-sm"
                      key={suggestion}
                      onClick={() => setInput(suggestion)}
                      type="button"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => {
                const isUser = message.role === 'user'
                return (
                  <article
                    className={`chat ${isUser ? 'chat-end' : 'chat-start'}`}
                    key={`${index}-${message.role}`}
                  >
                    <div className="chat-image avatar placeholder">
                      <div
                        className={`size-9 rounded-full ${
                          isUser
                            ? 'bg-neutral text-neutral-content'
                            : 'bg-primary text-primary-content'
                        }`}
                      >
                        {isUser ? (
                          <LuUserRound aria-label="You" className="size-4" />
                        ) : (
                          <LuBot aria-label="Claude" className="size-4" />
                        )}
                      </div>
                    </div>
                    <div className="chat-header mb-1 text-xs text-base-content/60">
                      {isUser ? 'You' : 'Claude'}
                    </div>
                    <div
                      className={`chat-bubble whitespace-pre-wrap ${
                        isUser
                          ? 'chat-bubble-primary'
                          : 'bg-base-200 text-base-content'
                      }`}
                    >
                      {message.content}
                    </div>
                  </article>
                )
              })
            )}

            {isSending && (
              <div className="chat chat-start">
                <div className="chat-image avatar placeholder">
                  <div className="size-9 rounded-full bg-primary text-primary-content">
                    <LuBot aria-hidden="true" className="size-4" />
                  </div>
                </div>
                <div className="chat-bubble bg-base-200 text-base-content">
                  <LuLoaderCircle
                    aria-label="Claude is thinking"
                    className="size-5 animate-spin"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-base-300 p-4 sm:p-6">
            {error && (
              <div className="alert alert-error mb-3 text-sm" role="alert">
                <LuCircleAlert aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}
            <form className="flex items-end gap-2" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="chat-prompt">
                Message Claude
              </label>
              <textarea
                className="textarea textarea-bordered min-h-12 flex-1 resize-none"
                id="chat-prompt"
                maxLength={4000}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === 'Enter' &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault()
                    event.currentTarget.form?.requestSubmit()
                  }
                }}
                placeholder="Message Claude..."
                rows={1}
                value={input}
              />
              <button
                aria-label="Send message"
                className="btn btn-primary btn-square"
                disabled={!input.trim() || isSending}
                type="submit"
              >
                {isSending ? (
                  <LuLoaderCircle aria-hidden="true" className="animate-spin" />
                ) : (
                  <LuSend aria-hidden="true" />
                )}
              </button>
            </form>
            <p className="mt-2 text-center text-xs text-base-content/50">
              AI can make mistakes. Verify important information.
            </p>
          </div>
        </section>

        <aside className="hidden border-l border-base-300 p-5 lg:block">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <LuMessageSquare
              aria-hidden="true"
              className="size-4 text-primary"
            />
            About this chat
          </div>
          <p className="mt-3 text-sm leading-6 text-base-content/60">
            Messages are sent to Anthropic Claude using a server-side API key.
            This conversation is not saved when you leave the page.
          </p>
          <div className="divider" />
          <div className="flex items-center gap-2 text-xs text-base-content/50">
            <span className="size-2 rounded-full bg-success" />
            Powered by Claude
          </div>
        </aside>
      </div>
    </div>
  )
}
