import type { LinkComponentProps } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { IconType } from 'react-icons/lib'

import { Link, useMatchRoute } from '@tanstack/react-router'
import {
  LuHouse,
  LuLoaderCircle,
  LuMoon,
  LuRefreshCw,
  LuSun,
} from 'react-icons/lu'
import { Route as indexRoute } from './_app'

export function ErrorPage() {
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <GoHome />
    </div>
  )
}

export function Spinner() {
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <LuLoaderCircle size={50} className="animate-spin grow" />
    </div>
  )
}

export function ReloadPage() {
  return (
    <Link
      className="btn btn-link btn-neutral text-base-content"
      to="."
      reloadDocument
    >
      <LuRefreshCw size={30} />
    </Link>
  )
}

export function GoHome() {
  const matchRoute = useMatchRoute()

  if (matchRoute({ to: indexRoute.to })) return <></>

  return (
    <Link to={indexRoute.to} className="btn btn-link btn-info">
      <LuHouse size={30} />
    </Link>
  )
}

const SIZE = 30

export function TogTheme() {
  return (
    <label className="swap swap-rotate">
      <input type="checkbox" value="light" className="theme-controller" />
      <LuSun className="swap-on" size={SIZE} />
      <LuMoon className="swap-off" size={SIZE} />
    </label>
  )
}

interface BtnProps extends Omit<LinkComponentProps, 'children'> {
  txt: string
  icon?: IconType
}

export function Btn({ txt, icon: Icon, className, ...props }: BtnProps) {
  return (
    <Link className={`btn btn-info ${className}`} {...props}>
      {Icon && <Icon size={15} />}
      {txt}
    </Link>
  )
}

export function Block({ children: _ }: { children: ReactNode }) {
  return <></>
}

export function NotFound() {
  return (
    <>
      <p>Error 404: Not found</p>
      <GoHome />
    </>
  )
}

export function BaseLayout({ children }: { children: ReactNode }) {
  return (
    <div className="px-3 py-1.5">
      <header className="mb-1.5 w-fit mx-auto">
        <TogTheme />
        <ReloadPage />
      </header>

      {children}

      <footer className="w-fit mx-auto mt-5">
        <GoHome />
      </footer>
    </div>
  )
}
