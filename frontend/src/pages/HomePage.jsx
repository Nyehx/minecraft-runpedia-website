import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
      <div className="space-y-6">
        <span className="inline-flex rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-300">
          Minecraft Speedrun knowledge base
        </span>

        <div className="space-y-4">
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Runpedia helps you collect, search, and share speedrunning strategies.
          </h1>

          <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            A small community-driven wiki for Minecraft speedrunning: routes, tricks, notes,
            tags, and useful references in one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/posts"
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Browse posts
          </Link>
          <Link
            to="/create"
            className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-600 hover:bg-slate-800"
          >
            Create a post
          </Link>
        </div>
      </div>

      <aside className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-2xl shadow-black/20">
        <h2 className="text-lg font-semibold text-white">What you can do</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
          <li>• Browse useful strategy posts</li>
          <li>• Search by title</li>
          <li>• Filter by tag and difficulty</li>
          <li>• Add new notes and references</li>
          <li>• Store image URLs for visual guides</li>
        </ul>
      </aside>
    </section>
  )
}

export default HomePage