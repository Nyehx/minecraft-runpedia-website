import { Link, NavLink } from 'react-router-dom'

const linkBase =
  'rounded-full px-4 py-2 text-sm font-medium transition hover:bg-slate-800 hover:text-white'

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-lg font-bold tracking-tight text-white">
          Runpedia
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-slate-800 text-white' : 'text-slate-300'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/posts"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-slate-800 text-white' : 'text-slate-300'}`
            }
          >
            Posts
          </NavLink>
          <NavLink
            to="/create"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-300'}`
            }
          >
            Create Post
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar