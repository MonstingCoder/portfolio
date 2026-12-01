import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import {
  LuArrowDown,
  LuArrowUpRight,
  LuCloudUpload,
  LuCode,
  LuDatabase,
  LuGithub,
  LuLayers,
  LuLinkedin,
  LuLockKeyhole,
  LuMail,
  LuMenu,
  LuMonitor,
  LuMoon,
  LuNetwork,
  LuPaintbrush,
  LuShieldCheck,
  LuSmartphone,
  LuSun,
} from 'react-icons/lu'
import {
  SiBun,
  SiGo,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTanstack,
  SiTypescript,
} from 'react-icons/si'

import type { IconType } from 'react-icons/lib'

export const Route = createFileRoute('/_app/')({ component: Home })

type ThemePreference = 'light' | 'dark' | 'system'

const themeStorageKey = 'portfolio-theme'

const themeOptions: {
  value: ThemePreference
  label: string
  icon: IconType
}[] = [
  { value: 'light', label: 'Light', icon: LuSun },
  { value: 'dark', label: 'Dark', icon: LuMoon },
  { value: 'system', label: 'System', icon: LuMonitor },
]

const skillGroups = [
  {
    title: 'Frontend',
    icon: LuPaintbrush,
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML & CSS', icon: SiHtml5 },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'TanStack Start', icon: SiTanstack },
      { name: 'Valibot', icon: LuShieldCheck },
    ],
  },
  {
    title: 'Backend',
    icon: LuDatabase,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'REST APIs', icon: LuNetwork },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Authentication', icon: LuLockKeyhole },
      { name: 'Bun', icon: SiBun },
      { name: 'Go', icon: SiGo },
      { name: 'Python', icon: SiPython },
      { name: 'SQLite', icon: SiSqlite },
    ],
  },
  {
    title: 'Workflow',
    icon: LuLayers,
    skills: [
      { name: 'Git & GitHub', icon: SiGithub },
      { name: 'Responsive design', icon: LuSmartphone },
      { name: 'Deployment', icon: LuCloudUpload },
    ],
  },
]

const projects = [
  {
    number: '01',
    type: 'Full-stack',
    name: 'Commerce dashboard',
    description:
      'A clear, data-rich workspace for managing products, orders, and day-to-day operations.',
    stack: [
      { name: 'React', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Node.js', icon: SiNodedotjs },
    ],
    color: 'bg-primary/10',
  },
  {
    number: '02',
    type: 'Web app',
    name: 'Team workspace',
    description:
      'A focused collaboration tool that helps small teams plan work and keep projects moving.',
    stack: [
      { name: 'React', icon: SiReact },
      { name: 'REST API', icon: LuNetwork },
      { name: 'PostgreSQL', icon: SiPostgresql },
    ],
    color: 'bg-success/10',
  },
  {
    number: '03',
    type: 'Product UI',
    name: 'Personal finance tracker',
    description:
      'A simple way to understand spending, set budgets, and build healthier financial habits.',
    stack: [
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'SQL', icon: LuDatabase },
    ],
    color: 'bg-warning/10',
  },
]

function ThemeSelector() {
  const [theme, setTheme] = useState<ThemePreference>('system')

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(themeStorageKey)
    if (
      savedTheme === 'light' ||
      savedTheme === 'dark' ||
      savedTheme === 'system'
    ) {
      setTheme(savedTheme)
    }
  }, [])

  useEffect(() => {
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

function TechnologyTag({ icon: Icon, name }: { icon: IconType; name: string }) {
  return (
    <span className="badge badge-outline h-auto gap-1.5 px-2 py-1.5">
      <Icon aria-hidden="true" className="size-3.5" />
      {name}
    </span>
  )
}

function Home() {
  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <header className="navbar mx-auto min-h-20 w-full max-w-6xl gap-2 border-b border-base-300 px-4 sm:px-6">
        <Link
          aria-label="Muhammad Varza home"
          className="btn btn-ghost gap-2 px-1 text-base font-semibold normal-case sm:text-lg"
          hash="home"
          to="/"
        >
          <span className="avatar placeholder">
            <span className="size-9 rounded-full bg-primary text-primary-content">
              V.
            </span>
          </span>
          <span className="hidden sm:inline">Muhammad Varza</span>
        </Link>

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

        <details className="dropdown dropdown-end md:hidden">
          <summary
            aria-label="Open navigation menu"
            className="btn btn-ghost btn-square btn-sm"
          >
            <LuMenu aria-hidden="true" className="size-5" />
          </summary>
          <ul className="menu dropdown-content z-10 mt-3 w-44 rounded-box bg-base-100 p-2 shadow-lg">
            <li>
              <Link hash="about" to="/">
                About
              </Link>
            </li>
            <li>
              <Link hash="skills" to="/">
                Skills
              </Link>
            </li>
            <li>
              <Link hash="work" to="/">
                Work
              </Link>
            </li>
            <li>
              <Link hash="contact" to="/">
                Contact
              </Link>
            </li>
          </ul>
        </details>
      </header>

      <main>
        <section
          className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-16 sm:px-8 sm:py-20 lg:min-h-[42rem] lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-24"
          id="home"
        >
          <div className="relative z-10">
            <p className="badge badge-outline mb-6 gap-2 px-3 py-3">
              <LuCode aria-hidden="true" className="size-4 text-primary" />
              Full-stack developer
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              I turn ideas into{' '}
              <span className="text-primary">digital experiences.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-base-content/70 sm:text-lg">
              I&apos;m Muhammad Varza Andi Zainuri — a full-stack developer who
              enjoys building thoughtful products, from the first line of UI to
              the logic behind it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link className="btn btn-primary" hash="work" to="/">
                Explore my work <LuArrowUpRight aria-hidden="true" />
              </Link>
              <Link className="btn btn-ghost" hash="contact" to="/">
                Get in touch <LuArrowDown aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-3 text-sm text-base-content/60">
              <a
                aria-label="GitHub"
                className="btn btn-circle btn-ghost btn-sm"
                href="https://github.com/MonstingCoder"
                rel="noreferrer"
                target="_blank"
              >
                <LuGithub aria-hidden="true" className="size-4" />
              </a>
              <a
                aria-label="LinkedIn"
                className="btn btn-circle btn-ghost btn-sm"
                href="https://www.linkedin.com/in/muhammmad-varza"
                rel="noreferrer"
                target="_blank"
              >
                <LuLinkedin aria-hidden="true" className="size-4" />
              </a>
              <a
                aria-label="Email"
                className="btn btn-circle btn-ghost btn-sm"
                href="mailto:muhammadvarza1905@gmail.com"
              >
                <LuMail aria-hidden="true" className="size-4" />
              </a>
              <span className="divider divider-horizontal mx-0" />
              <span>Based on curiosity, built with care.</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:justify-self-end">
            <div className="absolute inset-8 rounded-full bg-primary/10 blur-3xl" />
            <div className="card relative overflow-hidden border border-base-300 bg-base-100 shadow-2xl">
              <figure className="relative aspect-[4/5]">
                <img
                  alt="Profile photo of Muhammad Varza Andi Zainuri at sunset"
                  className="h-full w-full object-cover"
                  height="802"
                  src="/me.jpeg"
                  width="802"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral/90 via-neutral/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-neutral-content sm:p-8">
                  <p className="badge badge-primary mb-3 gap-1.5">
                    <LuCode aria-hidden="true" />
                    Developer profile
                  </p>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Muhammad Varza
                  </h2>
                  <p className="mt-1 text-sm text-neutral-content/80">
                    Full-stack developer
                  </p>
                </div>
              </figure>
              <div className="card-body flex-row items-center justify-between gap-3 p-4 sm:px-6">
                <span className="text-sm font-medium">
                  Thoughtful by design
                </span>
                <span className="badge badge-success badge-outline gap-1.5">
                  <LuShieldCheck aria-hidden="true" />
                  Built end to end
                </span>
              </div>
            </div>

            <div className="card absolute -bottom-8 left-2 hidden w-56 border border-base-300 bg-base-100 shadow-xl sm:block">
              <div className="card-body gap-2 p-4">
                <div className="flex items-center gap-2 text-xs text-base-content/60">
                  <LuCode aria-hidden="true" className="size-4 text-primary" />
                  developer.ts
                </div>
                <code className="text-xs leading-5">
                  <span className="text-secondary">const</span> building ={' '}
                  <span className="text-success">&quot;full-stack&quot;</span>
                </code>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-base-300 bg-base-200/60">
          <div className="mx-auto grid max-w-6xl gap-4 px-6 py-8 sm:px-8 md:grid-cols-[.45fr_1fr] md:items-center md:gap-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-base-content/60">
              A little about my approach
            </span>
            <p className="m-0 max-w-3xl text-lg leading-relaxed tracking-tight sm:text-xl">
              Great software is more than code. It&apos;s the right details,
              considered carefully — and a smooth experience from the first
              click to the last.
            </p>
          </div>
        </section>

        <section
          className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28"
          id="about"
        >
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              01 / About
            </p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Curious mind.{' '}
              <span className="text-primary">Full-stack toolkit.</span>
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 md:gap-20">
            <p className="m-0 max-w-xl text-xl leading-relaxed tracking-tight text-base-content/80 sm:text-2xl">
              I enjoy working across the entire product — shaping intuitive
              interfaces, building dependable APIs, and connecting everything
              into one cohesive experience.
            </p>
            <div className="space-y-4 text-sm leading-7 text-base-content/65">
              <p>
                My process is grounded in curiosity and continuous learning. I
                like breaking complex problems into clear, useful solutions and
                paying attention to the details that make a product feel right.
              </p>
              <p>
                Whether I&apos;m refining a component or designing how data
                flows through an application, I aim to make the work thoughtful,
                maintainable, and human.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-base-200/60" id="skills">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                02 / Toolkit
              </p>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Tools I use to{' '}
                <span className="text-primary">bring ideas to life.</span>
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {skillGroups.map(({ title, icon: Icon, skills }, index) => (
                <article
                  className="card border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-lg"
                  key={title}
                >
                  <div className="card-body">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-primary/70">
                        0{index + 1}
                      </span>
                      <Icon
                        aria-hidden="true"
                        className="size-5 text-primary"
                      />
                    </div>
                    <h3 className="card-title mt-3">{title}</h3>
                    <ul className="mt-2 flex list-none flex-wrap gap-2 p-0">
                      {skills.map((skill) => (
                        <li key={skill.name}>
                          <TechnologyTag icon={skill.icon} name={skill.name} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28"
          id="work"
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                03 / Selected work
              </p>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Ideas made <span className="text-primary">tangible.</span>
              </h2>
            </div>
            <a
              className="link link-hover inline-flex items-center gap-2 text-sm"
              href="https://github.com/MonstingCoder"
              rel="noreferrer"
              target="_blank"
            >
              More on GitHub <LuArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                className="card overflow-hidden border border-base-300 bg-base-100 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                key={project.number}
              >
                <div
                  className={`relative grid min-h-52 place-items-center overflow-hidden ${project.color}`}
                >
                  <span className="absolute left-4 top-4 font-mono text-xs text-base-content/60">
                    {project.number}
                  </span>
                  <div className="card w-3/4 border border-base-300 bg-base-100 shadow-lg">
                    <div className="card-body gap-3 p-4">
                      <div className="flex items-center justify-between">
                        <span className="h-2 w-20 rounded bg-base-content/70" />
                        <span className="badge badge-primary badge-xs" />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <span className="h-8 rounded bg-base-200" />
                        <span className="h-8 rounded bg-base-200" />
                        <span className="h-8 rounded bg-base-200" />
                      </div>
                      <div className="flex h-12 items-end gap-2 border-b border-base-300 px-2">
                        <span className="h-1/3 flex-1 rounded-t bg-primary/40" />
                        <span className="h-2/3 flex-1 rounded-t bg-primary/60" />
                        <span className="h-1/2 flex-1 rounded-t bg-primary/40" />
                        <span className="h-full flex-1 rounded-t bg-primary/70" />
                        <span className="h-3/4 flex-1 rounded-t bg-primary/50" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-body gap-3 p-5">
                  <span className="badge badge-ghost w-fit gap-1.5">
                    <LuLayers aria-hidden="true" />
                    {project.type}
                  </span>
                  <h3 className="card-title">{project.name}</h3>
                  <p className="text-sm leading-6 text-base-content/70">
                    {project.description}
                  </p>
                  <ul
                    aria-label="Technology stack"
                    className="mt-1 flex list-none flex-wrap gap-2 p-0"
                  >
                    {project.stack.map(({ name, icon }) => (
                      <li key={name}>
                        <TechnologyTag icon={icon} name={name} />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-base-content/50">
            These are sample project concepts — replace them with your own work
            and links.
          </p>
        </section>

        <section className="bg-neutral text-neutral-content" id="contact">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center sm:px-8 sm:py-24">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-content/60">
              04 / Contact
            </p>
            <h2 className="text-5xl font-semibold tracking-tight sm:text-6xl">
              Have an idea?
              <br />
              <span className="text-primary">Let&apos;s make it happen.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-neutral-content/70">
              I&apos;m always glad to connect, exchange ideas, and explore
              thoughtful ways to build for the web.
            </p>
            <a
              className="btn btn-primary mt-5"
              href="mailto:muhammadvarza1905@gmail.com"
            >
              Say hello <LuArrowUpRight aria-hidden="true" />
            </a>
            <div className="mt-14 flex flex-col items-center justify-center gap-4 border-t border-neutral-content/15 pt-7 text-sm sm:flex-row sm:gap-8">
              <a
                className="link link-hover inline-flex items-center gap-2 text-neutral-content/70"
                href="mailto:muhammadvarza1905@gmail.com"
              >
                <LuMail aria-hidden="true" /> muhammadvarza1905@gmail.com
              </a>
              <a
                className="link link-hover inline-flex items-center gap-2 text-neutral-content/70"
                href="https://github.com/MonstingCoder"
                rel="noreferrer"
                target="_blank"
              >
                <LuGithub aria-hidden="true" /> GitHub
              </a>
              <a
                className="link link-hover inline-flex items-center gap-2 text-neutral-content/70"
                href="https://www.linkedin.com/in/muhammmad-varza"
                rel="noreferrer"
                target="_blank"
              >
                <LuLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex min-h-20 max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-8">
        <Link
          className="link link-hover text-sm font-medium"
          hash="home"
          to="/"
        >
          Muhammad Varza Andi Zainuri
        </Link>
        <p className="m-0 text-xs text-base-content/50">
          Designed with intention. Built with care.
        </p>
        <Link className="link link-hover text-xs" hash="home" to="/">
          Back to top ↑
        </Link>
      </footer>
    </div>
  )
}
