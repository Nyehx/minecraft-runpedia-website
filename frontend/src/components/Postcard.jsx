import { Link } from 'react-router-dom'

function PostCard({ post }) {
  return (
    <Link
      to={`/posts/${post.id}`}
      className="block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-slate-700"
    >
      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt={post.title}
          className="h-52 w-full object-cover"
        />
      )}

      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold text-white">{post.title}</h2>
          <span className="shrink-0 rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
            {post.difficulty}
          </span>
        </div>

        <p className="line-clamp-4 text-sm leading-6 text-slate-300">
          {post.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags?.map(tag => (
            <span
              key={tag}
              className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
          <span>Version {post.version}</span>
          <span>{post.createdAt ? new Date(post.createdAt).toLocaleDateString() : ''}</span>
        </div>
      </div>
    </Link>
  )
}

export default PostCard