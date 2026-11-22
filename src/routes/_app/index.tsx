import { createFileRoute } from '@tanstack/react-router'
import { Block, Btn } from '../-comps'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/_app/')({ component: Home })

function Home() {
  return (
    <>
      <Block>
        <p>you cant see me</p>
        <Comp1 />
        <Comp2 />
      </Block>
      <Comp3 />
    </>
  )
}

function Comp3() {
  return <p>Hello world</p>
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
      />
      <Btn
        txt="Reset"
        onClick={() => {
          counter.current = 0
          console.log(`the counter is reset to ${counter.current}`)
        }}
      />
      <Btn
        txt="Re render"
        onClick={() => {
          render(Math.random())
          console.log('component re-rendered')
        }}
      />
    </>
  )
}
