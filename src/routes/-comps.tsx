import type { ComponentProps, ReactNode } from 'react'

import { LuMoon, LuSun } from 'react-icons/lu'

export function TogTheme() {
  return (
    <label className="swap swap-rotate">
      <input type="checkbox" value="light" className="theme-controller" />
      <LuSun className="swap-on size-9" />
      <LuMoon className="swap-off size-9" />
    </label>
  )
}

interface BtnProps extends Omit<ComponentProps<'button'>, 'children'> {
  txt: string
}

export function Btn({ txt, className, ...props }: BtnProps) {
  return (
    <button className={`btn btn-info ${className}`} {...props}>
      {txt}
    </button>
  )
}

interface BlockProps {
  children?: ReactNode
}

export function Block({ children: _ }: BlockProps) {
  return <></>
}
