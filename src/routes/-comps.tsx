import type { LinkComponentProps } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { IconType } from 'react-icons/lib'

import { Link, useMatchRoute } from '@tanstack/react-router'
import { LuHouse, LuMoon, LuSun } from 'react-icons/lu'
import { Route as indexRoute } from './_app'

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

interface BlockProps {
  children?: ReactNode
}

export function Block({ children: _ }: BlockProps) {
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
