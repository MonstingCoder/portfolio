import * as v from 'valibot'

import { createFileRoute, notFound } from '@tanstack/react-router'
import { useVirtualizer } from '@tanstack/react-virtual'
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useTransition,
} from 'react'
import {
  LuAlbum,
  LuCircleAlert,
  LuEraser,
  LuLoaderCircle,
  LuPlus,
  LuRefreshCw,
  LuRows2,
} from 'react-icons/lu'
import { Block, Btn } from '../-comps'

const URL = 'https://jsonplaceholder.typicode.com/comments'

const URLSchema = v.object({
  id: v.fallback(v.number(), -1),
  postId: v.fallback(v.number(), -1),
  name: v.fallback(v.string(), ''),
  email: v.fallback(v.pipe(v.string(), v.email()), ''),
  body: v.fallback(v.string(), ''),
})
const URLSSchema = v.array(URLSchema)

type URL = v.InferOutput<typeof URLSchema>
type URLS = v.InferOutput<typeof URLSSchema>

export const Route = createFileRoute('/_app/items/$')({
  component: RouteComponent,

  validateSearch: v.object({
    page: v.optional(v.fallback(v.number(), 1), 1),
    filter: v.optional(v.fallback(v.string(), ''), ''),
    sort: v.optional(
      v.fallback(v.picklist(['newest', 'oldest', 'price']), 'newest'),
      'newest',
    ),
  }),

  loaderDeps: ({ search }) => search,
  loader: async ({ deps: { page } }) => {
    const res = await fetch(`${URL}/${page}`)
    if (!res.ok) throw new Error('Error loading post')

    const data = await res.json()
    if (!data) throw notFound()

    return v.parse(URLSchema, data)
  },
})

// tempat latihan virtualizer, valibot, regex, dan react-router.
function RouteComponent() {
  return (
    <>
      <Block>
        <Comp1 />
        <Comp2 />
        <Comp3 />
        <Comp4 />
        <Comp5 />
        <Comp6 />
        <Comp7 />
        <Comp8 />
        <Comp9 />
        <Comp10 />
        <Comp11 />
        <Comp12 />
        <Comp13 />
      </Block>
      <Comp14 />
    </>
  )
}

function Comp14() {
  const [fName, setFName] = useState('')
  const [lName, setLName] = useState('')
  const name = `${fName} ${lName}`

  return (
    <>
      <input
        className="input"
        placeholder="Input firstname..."

        onChange={(e) => setFName(e.target.value)}
      />
      <br />
      <input
        className="input"
        placeholder="Input lastname..."

        onChange={(e) => setLName(e.target.value)}
      />

      <p className="mt-5">Fullname: {name}</p>
    </>
  )
}

function Comp13() {
  const data = Array.from({ length: 10_000 }, (_, k) =>
    Btn({
      txt: `: ${k + 1}`,
      icon: () => LuRows2({ size: 15 }),
      to: '/',
    }),
  )
  const ref = useRef<HTMLDivElement>(null)
  const virtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => ref.current,
    estimateSize: () => 50,
    overscan: 50,
  })

  return (
    <div ref={ref} className="h-155 overflow-auto">
      <div
        style={{ height: `${virtualizer.getTotalSize()}px` }}
        className="relative"
      >
        {virtualizer.getVirtualItems().map(({ key, index, start }) => (
          <div
            key={key}
            className="absolute"
            style={{
              transform: `translateY(${start}px)`,
            }}
          >
            {data.at(index)}
          </div>
        ))}
      </div>
    </div>
  )
}

function Comp12() {
  const parentRef = useRef(null)
  const data = Array.from({ length: 10_000 }, (_, i) => ({
    id: i + 1,
    nama: `User ${i + 1}`,
    email: `user${i + 1}@contoh.com`,
  }))

  const rowVirtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 20, // harus sama dengan tinggi baris asli
    overscan: 5,
  })

  const items = rowVirtualizer.getVirtualItems()
  const totalSize = rowVirtualizer.getTotalSize()
  const paddingTop = items.length ? items.at(0)?.start : 0
  const paddingBottom = items.length
    ? totalSize - items[items.length - 1]!.end
    : 0

  return (
    <div
      ref={parentRef}
      className="h-125 overflow-auto border border-base-300 rounded-box"
    >
      <table className="table table-pin-rows">
        <thead>
          <tr className="bg-base-200">
            <th>ID</th>
            <th>Nama</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {paddingTop! > 0 && (
            <tr>
              <td colSpan={3} className="p-0" style={{ height: paddingTop }} />
            </tr>
          )}

          {items.map((val) => {
            const row = data[val.index]
            return (
              <tr
                key={row!.id}
                className={`h-12 hover:bg-base-200 ${val.index % 2 ? 'bg-base-200/50' : ''}`}
              >
                <td>{row!.id}</td>
                <td>{row!.nama}</td>
                <td>{row!.email}</td>
              </tr>
            )
          })}

          {paddingBottom > 0 && (
            <tr>
              <td
                colSpan={3}
                className="p-0"
                style={{ height: paddingBottom }}
              />
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

function Comp11() {
  const parentRef = useRef<HTMLDivElement>(null)
  const length = 1_000_000
  const rowVirtualizer = useVirtualizer({
    count: length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 16,
    overscan: 5,
  })

  return (
    <div ref={parentRef} className="h-60 overflow-auto">
      <div
        style={{
          height: rowVirtualizer.getTotalSize(),
          position: 'relative',
          width: '100%',
        }}
      >
        {rowVirtualizer.getVirtualItems().map((item) => (
          <div
            key={item.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: item.size,
              transform: `translateY(${item.start}px)`,
            }}
          >
            <p>{item.index + 1}. Hello world</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Comp10() {
  const divRef = useRef<HTMLDivElement>(null)
  const [comments, setComments] = useState<URLS>()
  // const virtualizer = useVirtualizer({
  //   count: comments?.length as number,
  //   getScrollElement: () => divRef.current,
  //   estimateSize: () => 16,
  //   overscan: 5,
  //   gap: 5,
  // })

  useEffect(() => {
    const controller = new AbortController()

    ;(async () => {
      try {
        const res = await fetch(URL, {
          signal: controller.signal,
        })
        const data = await res.json()

        setComments(v.parse(URLSSchema, data))
      } catch (err) {
        if (err instanceof DOMException && err.name == 'AbortError') return
        console.log(err)
      }
    })()

    return () => controller.abort()
  }, [])

  return (
    <div
      ref={divRef}
      className="h-100 w-4/5 border-3 border-base-content/10 rounded-lg mx-auto overflow-auto"
    >
      <table className="table table-sm table-pin-rows table-zebra">
        <thead>
          <tr className="bg-base-300">
            <th></th>
            <th>Email</th>
            <th>Title</th>
            <th>Comment</th>
          </tr>
        </thead>
        <tbody>
          {comments
            ?.map(({ id, name: title, email, body: comment }, i) => (
              <tr key={id}>
                <td>{i + 1}.</td>
                <td>{email}</td>
                <td>{title}</td>
                <td>{comment}</td>
              </tr>
            ))
            .filter((_, i) => i < 10)}
        </tbody>
      </table>
    </div>
  )
}

function Comp9() {
  const nav = Route.useNavigate()
  const searchParams = Route.useSearch()
  const inputRef = useRef<HTMLInputElement>(null)

  const [isPending, startTransition] = useTransition()
  const { name, email, body } = Route.useLoaderData()

  useLayoutEffect(() => inputRef.current?.focus())

  return (
    <>
      <table className="table table-sm w-2/3 mx-auto border-3 border-base-content/5 bg-base-200">
        <thead>
          <tr>
            <th></th>
            <th>Key</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(searchParams).map(([k, val], i) => (
            <tr key={k}>
              <td>
                {isPending ? (
                  <LuLoaderCircle size={15} className="animate-spin" />
                ) : (
                  `${i + 1}.`
                )}
              </td>
              <td>
                {isPending ? (
                  <LuLoaderCircle size={15} className="animate-spin" />
                ) : (
                  k
                )}
              </td>
              <td>
                {isPending ? (
                  <LuLoaderCircle size={15} className="animate-spin" />
                ) : (
                  val
                )}
              </td>
            </tr>
          ))}
          <tr>
            <td>4.</td>
            <td>Name</td>
            <td>{name}</td>
          </tr>
          <tr>
            <td>5.</td>
            <td>Body</td>
            <td>{body}</td>
          </tr>
          <tr>
            <td>6.</td>
            <td>Email</td>
            <td>{email}</td>
          </tr>
        </tbody>
      </table>

      <input
        placeholder="Search items here..."
        className="input mt-10 block mx-auto"
        onChange={(e) =>
          startTransition(() =>
            e.target.value == 'reset'
              ? nav({
                  to: Route.to,
                  search: () => ({
                    page: undefined,
                    filter: undefined,
                    sort: undefined,
                  }),
                })
              : nav({
                  to: Route.to,
                  search: (prev) => ({
                    ...prev,
                    page: prev.page + 1,
                    filter: e.target.value,
                  }),
                }),
          )
        }
        ref={inputRef}
      />
    </>
  )
}

function Comp8() {
  useLayoutEffect(() => {
    // modul 1 :
    ;(() => {
      // 1.
      console.log('modul 1: no. 1')
    })()
  })
  return <p>Tanstack Router training is underway</p>
}

function Comp7() {
  useLayoutEffect(() => {
    // modul 1 :
    ;() => {
      // 1.
      let re = /[Gg]o/
      re

      // 2.
      re = /\d\w/

      // 3.
      console.log('a.b.c'.replace(/./g, '-'))
      // hasil: -----
      // supaya hanya titik aslinya yang diganti: /\./g

      // 4.
      re = /[^\d]/

      // 5.
      console.log('Tahun 2024 dan 1999'.match(/\d\d\d\d/g))
      // hasil: ['2024', '1999']
    }

    ;() => {
      // 1.
      let re = /^[a-b]{3,5}$/
      re

      // 2.
      re = /^08\d{8,11}$/

      // 3.
      console.log('aaa'.match(/a+?/))
      // hasil: ['a']
      console.log('aaa'.match(/a+/))
      // hasil: ['aaa']

      // 4.
      console.log('cat concat cat. bobcat'.match(/\bcat\b/g))
      // hasil: 2 kecocokan

      // 5.
      console.log('<a><b>'.match(/<.*>/))
      // hasil: ['<a><b>']
      console.log('<a><b>'.match(/<.*?>/))
      // hasil: ['<a>']

      // tujuan: untuk menggunakan regex di js, go, python, dan rust
    }

    ;(() => {
      // 1.
      let re = /^(jpg|png|gif)$/
      re

      // 2.
      re = /([a-b]+)@([a-b.]+)/

      // 3.
      re = /(?<user>[a-b]+)@(?<domain>[a-b.]+)/

      // 4.
      re = /\b(\w+) \1\b/

      // 5.
      console.log('Monsco, Budi'.replace(/^([A-Za-z]+), ([A-Za-z]+)$/, '$2 $1'))

      // 6.
      // karena di regex di go tidak ada backreference, laternatifnya cek dengan kode
      // biasa.
    })()
  })
  return <p>Regex training is underway</p>
}

function Comp6() {
  useLayoutEffect(() => {
    // modul 1 :
    ;() => {
      // 1.
      const ProductSchema = v.object({
        id: v.number(),
        name: v.string(),
        price: v.number(),
        inStock: v.boolean(),
        tags: v.optional(v.string()),
      })

      // 2.
      console.log(
        v.safeParse(ProductSchema, {
          id: 1,
          name: 'Keyboard',
          price: '250000',
          inStock: true,
        }).success
          ? 'berhasil'
          : 'gagal',
      )

      // 3.
      const StatusSchema = v.picklist(['draft', 'published', 'archived'])
      // type Status = v.InferOutput<typeof StatusSchema>
      StatusSchema

      // 4.
      // bedanya adalah parse melempar error sedangkan safeParse tidak, pakai parse jika
      // ingin aplikasi langsung berhenti saat validasi gagal, tapi jika tidak pilih
      // safeParse.
    }

    // modul 2 :
    ;() => {
      // 1.
      const PasswordSchema = v.pipe(
        v.string('password harus berupa string'),
        v.minLength(8, 'panjang password minimal 8 karakter'),
        v.regex(/[A-Z]/, 'harus mengandung minimal 1 huruf kapital'),
        v.regex(/\d/, 'harus mengandung minimal 1 angka'),
      )

      // 2.
      const PostSchema = v.object({
        title: v.pipe(v.string(), v.trim(), v.minLength(5), v.maxLength(100)),
        slug: v.pipe(v.string(), v.regex(/^[a-z\d-]+$/)),
        rating: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
      })
      PostSchema

      // 3.
      console.log(v.safeParse(PasswordSchema, 'abc').issues)
      console.log(
        v.safeParse(PasswordSchema, 'abc', { abortPipeEarly: true }).issues,
      )

      // 4.
      // untuk meghonagkan trailing space dan mendapatkan panjang asli string.
      // validasi: mengecek kesesuaian input.
      // tansformasi: mengubah input.
    }

    // modul 3 :
    ;() => {
      // 1.
      const OrderSchema = v.object({
        id: v.pipe(v.string(), v.uuid()),
        items: v.pipe(
          v.array(
            v.object({
              productId: v.number(),
              qty: v.pipe(v.number(), v.integer(), v.minValue(1)),
            }),
          ),
          v.minLength(1),
        ),
        status: v.picklist(['pending', 'paid', 'shipped']),
        note: v.optional(v.pipe(v.string(), v.maxLength(200))),
      })
      OrderSchema
      // type Order = v.InferOutput<typeof OrderSchema>

      // 2.
      const PaymentSchema = v.variant('type', [
        v.object({
          type: v.literal('card'),
          cardNumber: v.pipe(v.string(), v.regex(/^\d{16}$/)),
        }),
        v.object({
          type: v.literal('transfer'),
          bank: v.pipe(v.string(), v.nonEmpty()),
        }),
        v.object({ type: v.literal('cash') }),
      ])
      console.log(
        v.safeParse(PaymentSchema, {
          type: 'card',
          cardNumber: '123',
        }).issues,
      )
      console.log(v.safeParse(PaymentSchema, { type: 'crypto' }).issues)

      // 3.
      const UserSchema = v.object({
        id: v.number(),
        name: v.string(),
        email: v.pipe(v.string(), v.email()),
        password: v.string(),
      })
      const CreateUserSchema = v.omit(UserSchema, ['id'])
      const UpdateUserSchema = v.partial(CreateUserSchema)
      UpdateUserSchema
      const PublicUserSchema = v.omit(UserSchema, ['password'])
      PublicUserSchema

      // 4.
      // union: salah satu dari beberapa tipe.
      // variant: discriminated union yang dibedakan oleh satu key.
      // pilih record saat key tidak ditentukan dan object saat key sudah pasti.
      // omit password penting supaya password tidak bocor ke public.
    }

    // modul 4 :
    ;(() => {
      // 1.
      const ProfileSchema = v.object({
        name: v.pipe(v.string(), v.trim()),
        age: v.optional(v.number(), 18),
        createdAt: v.pipe(
          v.string(),
          v.transform((s) => new Date(s)),
        ),
      })
      ProfileSchema
    })()
  })
  return <p>Valibot training is underway</p>
}

function Comp5() {
  const inRef = useRef<HTMLInputElement>(null)
  const schema = v.object({
    in1: v.number(),
  })
  const [inp, setInp] = useState<v.InferOutput<typeof schema>>()
  const res = v.is(schema, inp) ? inp.in1 : 'Parse failed!'

  useLayoutEffect(() => inRef.current?.focus(), [inRef])

  return (
    <>
      <input
        ref={inRef}
        onChange={(e) => setInp((prev) => ({ ...prev, in1: +e.target.value }))}

        placeholder="Input text here..."
        className="input mb-2"
      />
      <p>Output: {res}</p>
    </>
  )
}

function Comp4() {
  const helloWorlds = Array.from({ length: 200 }, (_, k) => (
    <tr key={k}>
      <td>{k + 1}</td>
      <td>Hello</td>
      <td>World</td>
    </tr>
  ))
  return (
    <table className="table table-zebra mx-auto w-1/2 table-xs">
      <thead>
        <tr>
          <th></th>
          <th>First word</th>
          <th>Second word</th>
        </tr>
      </thead>
      <tbody>{helloWorlds}</tbody>
    </table>
  )
}

const DESTINATION = 'didnt/exists'

function Comp3() {
  return (
    <>
      <p>Hello</p>
      <Btn
        from={Route.path}
        // to="/about/$"
        txt="About"
        icon={LuAlbum}
      />
      <Btn
        from={Route.path}
        // to="/about/$"
        params={{ _splat: DESTINATION }}

        txt={`To ${DESTINATION} page`}
        icon={LuCircleAlert}
      />
    </>
  )
}

function Comp2() {
  const [counter, setCounter] = useState(0)
  useEffect(() => {
    const id = setTimeout(() => {
      setCounter((prev) => prev + 1)

      // /*
      for (let i = 0; i < counter * 10; i++)
        console.log(`number is set to ${counter}`)
      // */
    }, 1_000)

    return () => clearTimeout(id)
  }, [])

  return <p>Render count: {counter}</p>
}

function Comp1() {
  const counter = useRef(0)
  const [, render] = useState(0)

  return (
    <>
      <p>counter: {counter.current}</p>
      <Btn
        txt="Increment"
        onClick={() => console.log(`button clicked ${++counter.current} times`)}
        icon={LuPlus}
      />
      <Btn
        txt="Reset"
        onClick={() => {
          counter.current = 0
          console.log(`the counter is reset to ${counter.current}`)
        }}
        icon={LuEraser}
      />
      <Btn
        txt="Re render"
        onClick={() => {
          render(Math.random())
          console.log('component re-rendered')
        }}
        icon={LuRefreshCw}
      />
    </>
  )
}
