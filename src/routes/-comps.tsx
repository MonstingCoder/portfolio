import type { LinkComponentProps } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { IconType } from 'react-icons/lib'

import { useLayoutEffect, useState } from 'react'

import { Link, useMatchRoute } from '@tanstack/react-router'
import {
  LuHouse,
  LuLoaderCircle,
  LuMonitor,
  LuMoon,
  LuRefreshCw,
  LuSun,
} from 'react-icons/lu'
import { Route as indexRoute } from './_app'

export function TechnologyTag({
  icon: Icon,
  name,
}: {
  icon: IconType
  name: string
}) {
  return (
    <span className="badge badge-outline h-auto gap-1.5 px-2 py-1.5">
      <Icon aria-hidden="true" className="size-3.5" />
      {name}
    </span>
  )
}

type ThemePreference = 'light' | 'dark' | 'system'

const themeOptions: {
  value: ThemePreference
  label: string
  icon: IconType
}[] = [
  { value: 'light', label: 'Light', icon: LuSun },
  { value: 'dark', label: 'Dark', icon: LuMoon },
  { value: 'system', label: 'System', icon: LuMonitor },
]

const themeStorageKey = 'portfolio-theme'

export function ThemeSelector() {
  const [theme, setTheme] = useState<ThemePreference>('system')
  // const [theme, setTheme] = useState<ThemePreference>(() => {
  //   if (typeof window === 'undefined') return 'system'
  //   const saved = window.localStorage.getItem(themeStorageKey)
  //   return saved === 'light' || saved === 'dark' || saved === 'system'
  //     ? saved
  //     : 'system'
  // })

  useLayoutEffect(() => {
    const savedTheme = window.localStorage.getItem(themeStorageKey)
    if (
      savedTheme === 'light' ||
      savedTheme === 'dark' ||
      savedTheme === 'system'
    ) {
      setTheme(savedTheme)
    }
  }, [])

  useLayoutEffect(() => {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = () => {
      document.documentElement.dataset.theme =
        theme === 'system' ? (colorScheme.matches ? 'dark' : 'light') : theme
    }

    applyTheme()
    colorScheme.addEventListener('change', applyTheme)
    return () => colorScheme.removeEventListener('change', applyTheme)
  }, [theme])

  function chooseTheme(nextTheme: ThemePreference) {
    window.localStorage.setItem(themeStorageKey, nextTheme)
    setTheme(nextTheme)
  }

  return (
    <div aria-label="Color theme" className="join" role="group">
      {themeOptions.map(({ value, label, icon: Icon }) => (
        <button
          aria-label={`Use ${label.toLowerCase()} theme`}
          aria-pressed={theme === value}
          className={`btn btn-xs join-item sm:btn-sm ${
            theme === value ? 'btn-primary' : 'btn-ghost'
          }`}
          key={value}
          onClick={() => chooseTheme(value)}
          type="button"
        >
          <Icon aria-hidden="true" className="size-4" />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  )
}

// my components :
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
    <Link to="." reloadDocument className="btn btn-info btn-link">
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
      <header className="w-fit mx-auto mb-1.5">
        <TogTheme />
      </header>

      {children}

      <footer className="w-fit mx-auto mt-5">
        <GoHome />
        <ReloadPage />
      </footer>
    </div>
  )
}
