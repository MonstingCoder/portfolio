import { Link, createFileRoute } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import {
  LuArrowDown,
  LuArrowUpRight,
  LuBird,
  LuBot,
  LuCalculator,
  LuChevronLeft,
  LuChevronRight,
  LuCloudUpload,
  LuCode,
  LuDatabase,
  LuGithub,
  LuGlobe,
  LuLayers,
  LuLinkedin,
  LuLockKeyhole,
  LuMail,
  LuNetwork,
  LuPaintbrush,
  LuShieldCheck,
  LuSmartphone,
} from 'react-icons/lu'
import {
  SiBun,
  SiDaisyui,
  SiGithub,
  SiGo,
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

import { TechnologyTag } from '../-comps'

export const Route = createFileRoute('/_app/')({ component: Home })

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
    type: 'AI assistant',
    name: 'Claude chatbot',
    description:
      'A conversational assistant powered by Claude with a responsive chat interface.',
    to: '/app/chatbot',
    icon: LuBot,
    stack: [
      { name: 'Claude API', icon: LuBot },
      { name: 'TanStack Start', icon: SiTanstack },
      { name: 'React', icon: SiReact },
    ],
    color: 'bg-primary/10',
    preview: 'chat',
  },
  {
    number: '02',
    type: 'Network utility',
    name: 'IPv4 subnet calculator',
    description:
      'Calculate CIDR network details, subnet masks, address ranges, and usable hosts.',
    to: '/app/ip-calc',
    icon: LuGlobe,
    stack: [
      { name: 'IPv4', icon: LuGlobe },
      { name: 'CIDR', icon: LuNetwork },
      { name: 'React', icon: SiReact },
    ],
    color: 'bg-success/10',
    preview: 'network',
  },
  {
    number: '03',
    type: 'Everyday tool',
    name: 'Basic calculator',
    description:
      'A handy calculator for everyday arithmetic, with keyboard support.',
    to: '/app/calc',
    icon: LuCalculator,
    stack: [
      { name: 'Arithmetic', icon: LuCalculator },
      { name: 'Keyboard', icon: LuCode },
      { name: 'React', icon: SiReact },
    ],
    color: 'bg-warning/10',
    preview: 'calculator',
  },
  {
    number: '04',
    type: 'Social feed',
    name: 'Chirper',
    description:
      'A lightweight micro-post feed. Create, edit, and delete chirps in your current session.',
    to: '/app/chirper',
    icon: LuBird,
    stack: [
      { name: 'React', icon: SiReact },
      { name: 'Session state', icon: LuLayers },
      { name: 'DaisyUI', icon: LuPaintbrush },
    ],
    color: 'bg-secondary/10',
    preview: 'chirper',
  },
] as const

function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  return (
    <div
      aria-hidden="true"
      className={`relative grid min-h-52 place-items-center overflow-hidden ${project.color}`}
    >
      <div className="absolute inset-0 bg-linear-to-br from-base-100/20 to-transparent" />
      <span className="absolute left-4 top-4 font-mono text-xs text-base-content/60">
        {project.number}
      </span>
      {project.preview === 'chat' && (
        <div className="card w-4/5 max-w-72 border border-base-300 bg-base-100 shadow-lg">
          <div className="flex items-center gap-2 border-b border-base-300 px-3 py-2">
            <span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-content">
              <LuBot className="size-4" />
            </span>
            <span className="text-xs font-semibold">Chat with Claude</span>
            <span className="ml-auto size-2 rounded-full bg-success" />
          </div>
          <div className="space-y-2 p-3">
            <div className="chat chat-start">
              <div className="chat-bubble chat-bubble-sm bg-base-200 text-[10px] text-base-content">
                How can I help you today?
              </div>
            </div>
            <div className="chat chat-end">
              <div className="chat-bubble chat-bubble-primary chat-bubble-sm text-[10px]">
                Let&apos;s build something.
              </div>
            </div>
            <div className="h-7 rounded-lg border border-base-300 bg-base-100" />
          </div>
        </div>
      )}
      {project.preview === 'network' && (
        <div className="card w-4/5 max-w-72 border border-base-300 bg-base-100 shadow-lg">
          <div className="card-body gap-3 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <LuGlobe className="size-4 text-success" />
              IPv4 subnet calculator
            </div>
            <div className="input input-sm flex h-8 items-center border-base-300 font-mono text-[10px]">
              192.168.1.10/24
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-base-200 p-2">
                <p className="text-[9px] text-base-content/50">Network</p>
                <p className="font-mono text-[10px] font-semibold">
                  192.168.1.0
                </p>
              </div>
              <div className="rounded-lg bg-base-200 p-2">
                <p className="text-[9px] text-base-content/50">Usable hosts</p>
                <p className="font-mono text-[10px] font-semibold">254</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {project.preview === 'calculator' && (
        <div className="card w-4/5 max-w-64 border border-base-300 bg-base-100 shadow-lg">
          <div className="card-body gap-3 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <LuCalculator className="size-4 text-warning" />
              Calculator
            </div>
            <div className="rounded-lg bg-base-200 px-3 py-2 text-right font-mono text-lg font-semibold">
              1,024
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {['AC', '±', '%', '÷', '7', '8', '9', '×'].map((key) => (
                <span
                  className={`grid h-7 place-items-center rounded-md text-[10px] ${
                    ['÷', '×'].includes(key)
                      ? 'bg-warning/20 text-warning'
                      : 'bg-base-200'
                  }`}
                  key={key}
                >
                  {key}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      {project.preview === 'chirper' && (
        <div className="card w-4/5 max-w-72 border border-base-300 bg-base-100 shadow-lg">
          <div className="flex items-center gap-2 border-b border-base-300 px-3 py-2">
            <span className="grid size-7 place-items-center rounded-full bg-secondary text-secondary-content">
              <LuBird className="size-4" />
            </span>
            <span className="text-xs font-semibold">Chirper</span>
            <span className="badge badge-outline badge-xs ml-auto">
              Session
            </span>
          </div>
          <div className="space-y-2 p-3">
            <div className="rounded-xl bg-base-200 p-2.5">
              <p className="mb-1 text-[9px] font-semibold">Varza</p>
              <p className="text-[10px] leading-4">
                A small idea can become something useful. Keep building! ✨
              </p>
            </div>
            <div className="flex items-center gap-2 px-1 text-[9px] text-base-content/50">
              <span className="h-1.5 flex-1 rounded-full bg-primary/20">
                <span className="block h-full w-2/3 rounded-full bg-primary" />
              </span>
              67/255
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Home() {
  const projectScrollerRef = useRef<HTMLDivElement>(null)
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const projectCount = projects.length + 1

  function moveProject(direction: -1 | 1) {
    const nextIndex = Math.max(
      0,
      Math.min(projectCount - 1, activeProjectIndex + direction),
    )
    setActiveProjectIndex(nextIndex)
    projectScrollerRef.current?.children[nextIndex]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'start',
    })
  }

  return (
    <>
      <section
        className="mx-auto grid w-full max-w-6xl scroll-mt-24 items-center gap-14 px-6 py-16 sm:px-8 sm:py-20 lg:min-h-168 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-24"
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
            <figure className="relative aspect-4/5">
              <img
                alt="Profile photo of Muhammad Varza Andi Zainuri at sunset"
                className="h-full w-full object-cover"
                height="802"
                src="/img/hero.png"
                width="802"
              />
              <div className="absolute inset-0 bg-linear-to-t from-neutral/90 via-neutral/10 to-transparent" />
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
              <span className="text-sm font-medium">Thoughtful by design</span>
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
            considered carefully — and a smooth experience from the first click
            to the last.
          </p>
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:px-8 sm:py-28"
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
            interfaces, building dependable APIs, and connecting everything into
            one cohesive experience.
          </p>
          <div className="space-y-4 text-sm leading-7 text-base-content/65">
            <p>
              My process is grounded in curiosity and continuous learning. I
              like breaking complex problems into clear, useful solutions and
              paying attention to the details that make a product feel right.
            </p>
            <p>
              Whether I&apos;m refining a component or designing how data flows
              through an application, I aim to make the work thoughtful,
              maintainable, and human.
            </p>
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 bg-base-200/60" id="skills">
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
                    <Icon aria-hidden="true" className="size-5 text-primary" />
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
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:px-8 sm:py-28"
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
          <div className="flex items-center gap-3">
            <a
              className="link link-hover hidden items-center gap-2 text-sm sm:inline-flex"
              href="https://github.com/MonstingCoder"
              rel="noreferrer"
              target="_blank"
            >
              More on GitHub <LuArrowUpRight aria-hidden="true" />
            </a>
            <div className="join">
              <button
                aria-label="Previous project"
                className="btn btn-outline btn-sm join-item btn-square"
                disabled={activeProjectIndex === 0}
                onClick={() => moveProject(-1)}
                type="button"
              >
                <LuChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                aria-label="Next project"
                className="btn btn-outline btn-sm join-item btn-square"
                disabled={activeProjectIndex === projectCount - 1}
                onClick={() => moveProject(1)}
                type="button"
              >
                <LuChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="-mx-4 overflow-hidden px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div
            className="flex snap-x snap-mandatory gap-5 scroll-smooth"
            ref={projectScrollerRef}
          >
            {projects.map((project) => {
              const ProjectIcon = project.icon
              return (
                <Link
                  aria-label={`Open ${project.name}`}
                  className="card w-[min(85vw,24rem)] shrink-0 snap-start overflow-hidden border border-base-300 bg-base-100 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  key={project.number}
                  to={project.to}
                >
                  <ProjectPreview project={project} />
                  <div className="card-body gap-3 p-5">
                    <span className="badge badge-ghost w-fit gap-1.5">
                      <ProjectIcon aria-hidden="true" />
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
                    <span className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-primary">
                      Open app
                      <LuArrowUpRight
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </span>
                  </div>
                </Link>
              )
            })}
            <article className="card w-[min(85vw,24rem)] shrink-0 snap-start overflow-hidden border border-base-300 bg-base-100 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <figure className="relative min-h-52 overflow-hidden bg-base-200">
                <img
                  alt="Cipta Karya inventory system dashboard and overview"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-300 hover:scale-105"
                  height="1440"
                  loading="lazy"
                  src="/img/sistem-inventaris-cipta-karya.jpeg"
                  width="2631"
                />
              </figure>
              <div className="card-body gap-3 p-5">
                <span className="badge badge-ghost w-fit gap-1.5">
                  <LuDatabase aria-hidden="true" />
                  Inventory management
                </span>
                <h3 className="card-title break-all">
                  sistem-inventaris-cipta-karya
                </h3>
                <p className="text-sm leading-6 text-base-content/70">
                  Cipta Karya inventory management system, split into frontend
                  and backend repositories.
                </p>
                <ul
                  aria-label="Backend technology stack"
                  className="flex list-none flex-wrap gap-2 p-0"
                >
                  {[
                    { name: 'React', icon: SiReact },
                    { name: 'TanStack Router', icon: SiTanstack },
                    { name: 'Tailwind CSS', icon: SiTailwindcss },
                    { name: 'DaisyUI', icon: SiDaisyui },
                    { name: 'Valibot', icon: LuShieldCheck },
                    { name: 'Go', icon: SiGo },
                    { name: 'GORM', icon: LuDatabase },
                  ].map(({ name, icon }) => (
                    <li key={name}>
                      <TechnologyTag icon={icon} name={name} />
                    </li>
                  ))}
                </ul>
                <div className="mt-1 flex flex-wrap gap-2">
                  <a
                    className="btn btn-primary btn-sm flex-1"
                    href="https://github.com/MonstingCoder/manajemen-stok-barang-ciptakarya-frontend"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <LuGithub aria-hidden="true" />
                    Frontend
                    <LuArrowUpRight aria-hidden="true" />
                  </a>
                  <a
                    className="btn btn-outline btn-sm flex-1"
                    href="https://github.com/MonstingCoder/manajemen-stok-barang-ciptakarya-backend"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <LuGithub aria-hidden="true" />
                    Backend
                    <LuArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="scroll-mt-24 bg-neutral text-neutral-content"
        id="contact"
      >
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
    </>
  )
}
