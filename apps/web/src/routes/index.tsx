import { APP_NAME } from '@capcut-web/shared'
import { createFileRoute } from '@tanstack/react-router'

import { env } from '~/lib/env'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-neutral-950 px-6 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.28),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.2),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/80 to-transparent" />

      <section className="relative mx-auto max-w-4xl text-center">
        <div className="mx-auto mb-8 flex size-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-2xl shadow-violet-500/20 backdrop-blur">
          <svg
            aria-hidden="true"
            className="size-8"
            fill="none"
            viewBox="0 0 32 32"
          >
            <path
              d="M7 9.5h18M7 22.5h18M10.5 7l11 18M21.5 7l-11 18"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <p className="mb-4 text-sm font-semibold tracking-[0.28em] text-violet-300 uppercase">
          Create without limits
        </p>
        <h1 className="text-5xl font-black tracking-tight sm:text-7xl">
          {APP_NAME}
        </h1>
        <p className="mt-6 text-xl text-neutral-300 sm:text-2xl">
          Video Editor Platform
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-neutral-400">
          A production-ready foundation for collaborative, browser-based video
          editing.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <span className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950">
            Editor coming soon
          </span>
          <span className="rounded-full border border-white/15 px-6 py-3 text-sm text-neutral-300">
            API: {env.apiUrl}
          </span>
        </div>
      </section>
    </main>
  )
}
