import { createFileRoute } from '@tanstack/react-router'
import { Btn } from '../-comps'
import { LuArrowRight } from 'react-icons/lu'

export const Route = createFileRoute('/_app/')({ component: Home })

function Home() {
  return (
    <>
      <p>Hello from index!</p>
      <Btn
        txt="To hello api"
        icon={() => <LuArrowRight size={20} />}
        className="mt-5"

        to="/api/hello"
      />
      <br />
      <Btn
        txt="To posts page"
        icon={() => <LuArrowRight size={20} />}
        className="mt-5"

        to="/posts"
      />
      <br />
      <Btn
        txt="To about page"
        icon={() => <LuArrowRight size={20} />}
        className="mt-5"

        to="/about"
      />
      <br />
      <Btn
        txt="To items page"
        icon={() => <LuArrowRight size={20} />}
        className="mt-5"

        to="/items/$"
        params={{ _splat: 'macbook/m6/max' }}
        search={{
          page: 1,
          filter: 'computer',
          sort: 'price',
        }}
      />
    </>
  )
}
