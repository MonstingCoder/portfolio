import * as v from 'valibot'

import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  LuAlbum,
  LuCircleAlert,
  LuEraser,
  LuPlus,
  LuRefreshCw,
} from 'react-icons/lu'
import { Block, Btn } from '../-comps'

export const Route = createFileRoute('/_app/')({ component: Home })

function Home() {
  return (
    <>
      <Block>
        <p>you cant see me</p>
        <Comp1 />
        <Comp2 />
        <Comp3 />
        <Comp4 />
      </Block>
      <Comp5 />
    </>
  )
}

function Comp5() {
  const inRef = useRef<HTMLInputElement>(null)
  const schema = v.number()
  const [inp, setInp] = useState('')

  useLayoutEffect(() => inRef.current?.focus(), [inRef])

  return (
    <>
      <input
        ref={inRef}
        onChange={(e) => setInp(e.target.value)}

        placeholder="Input text here..."
        className="input mb-2"
      />
      <p>
        Output: {v.is(schema, +inp) || inp.length == 0 ? inp : 'Parse failed!'}
      </p>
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
      <Btn from={Route.path} to="/about/$" txt="About" icon={LuAlbum} />
      <Btn
        from={Route.path}
        to="/about/$"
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
