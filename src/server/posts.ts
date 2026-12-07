import { createServerFn } from '@tanstack/react-start'
import * as v from 'valibot'

const PostSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(1)),
  title: v.pipe(v.string(), v.maxLength(200)),
})

const CreatePostSchema = v.omit(PostSchema, ['id'])
type CreatePost = v.InferOutput<typeof CreatePostSchema>

// temp in memory db :
const posts = [{ id: 1, title: 'hello' }]

export const getPosts = createServerFn({ method: 'GET' }).handler(
  async () => posts,
)
export const createPost = createServerFn({ method: 'POST' })
  .validator((input: CreatePost) => v.parse(CreatePostSchema, input))
  .handler(async ({ data }) => {
    const id = posts.length + 1

    posts.push({
      id,
      ...data,
    })

    return id
  })
export const clearPosts = createServerFn({ method: 'POST' }).handler(
  async () => (posts.length = 0),
)
