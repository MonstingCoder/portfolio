import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'
import { LuArrowUp, LuArrowUpRight, LuMenu } from 'react-icons/lu'
import { ThemeSelector } from '../-comps'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
})

function RouteComponent() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    function closeMenuOnOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !mobileMenuRef.current?.contains(event.target)
      ) {
        mobileMenuRef.current?.removeAttribute('open')
      }
    }

    document.addEventListener('pointerdown', closeMenuOnOutsideClick)
    return () =>
      document.removeEventListener('pointerdown', closeMenuOnOutsideClick)
  }, [])

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b border-base-300 bg-base-100/95 backdrop-blur">
        <div className="navbar mx-auto min-h-20 max-w-6xl gap-2 px-4 sm:px-6">
          <Link
            aria-label="Muhammad Varza home"
            className="gap-2 px-1 text-base font-semibold normal-case sm:text-lg"
            hash="home"
            to="/"
          >
            <span>Muhammad Varza</span>
          </Link>

          {/* Desktop menu */}
          <nav
            aria-label="Main navigation"
            className="ml-auto hidden items-center gap-1 md:flex"
          >
            <Link className="btn btn-ghost btn-sm" hash="about" to="/">
              About
            </Link>
            <Link className="btn btn-ghost btn-sm" hash="skills" to="/">
              Skills
            </Link>
            <Link className="btn btn-ghost btn-sm" hash="work" to="/">
              Work
            </Link>
            <Link className="btn btn-outline btn-sm ml-2" hash="contact" to="/">
              Let&apos;s talk <LuArrowUpRight aria-hidden="true" />
            </Link>
          </nav>

          <div className="ml-auto md:ml-4">
            <ThemeSelector />
          </div>

          {/* Mobile menu */}
          <details
            className="dropdown dropdown-end md:hidden"
            ref={mobileMenuRef}
          >
            <summary
              aria-label="Open navigation menu"
              className="btn btn-ghost btn-square btn-sm"
            >
              <LuMenu aria-hidden="true" size={20} />
            </summary>
            <ul className="menu dropdown-content z-10 mt-3 w-44 rounded-box p-2 shadow-lg">
              <li>
                <Link
                  hash="about"
                  onClick={() => mobileMenuRef.current?.removeAttribute('open')}
                  to="/"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  hash="skills"
                  onClick={() => mobileMenuRef.current?.removeAttribute('open')}
                  to="/"
                >
                  Skills
                </Link>
              </li>
              <li>
                <Link
                  hash="work"
                  onClick={() => mobileMenuRef.current?.removeAttribute('open')}
                  to="/"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  hash="contact"
                  onClick={() => mobileMenuRef.current?.removeAttribute('open')}
                  to="/"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </details>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="mx-auto flex min-h-20 max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-8">
        <Link className="text-sm font-medium" hash="home" to="/">
          Muhammad Varza
        </Link>
        <p className="m-0 text-xs text-base-content/50">
          Designed with intention. Built with care.
        </p>
        <Link
          hash="home"
          to="/"
          className="inline-flex items-center text-sm gap-2"
        >
          Back to top <LuArrowUp size={20} />
        </Link>
      </footer>
    </div>
  )
}
