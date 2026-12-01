import { createFileRoute } from '@tanstack/react-router'
import { Btn } from '../-comps'
import { LuArrowRight } from 'react-icons/lu'

export const Route = createFileRoute('/_app/')({ component: Home })

function Home() {
  return (
    <>
      <p>Hello: {Route.fullPath}</p>
      <Btn
        className="mt-5"
        txt="To About page"
        icon={() => <LuArrowRight size={20} />}

        from={Route.path}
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
