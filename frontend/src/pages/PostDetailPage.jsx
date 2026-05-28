import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import postsService from '../services/posts'

function PostDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true)
                const data = await postsService.getPostById(id)
                setPost(data)
            } catch (err) {
                setError('Failed to load post')
            } finally {
                setLoading(false)
            }
        }

        fetchPost()
    }, [id])

    if (loading) {
        return (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-300">
                Loading post...
            </div>
        )
    }

    const handleDelete = async () => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this post?'
        )

        if (!confirmed) return

        try {
            await postsService.deletePost(id)

            navigate('/posts')
        } catch (error) {
            console.error(error)
            alert('Failed to delete post')
        }
    }

    if (error) {
        return (
            <div className="space-y-4 rounded-2xl border border-red-900/40 bg-red-950/40 p-6 text-red-200">
                <p>{error}</p>
                <Link
                    to="/posts"
                    className="inline-flex text-sm font-medium text-indigo-300 hover:text-indigo-200"
                >
                    Back to posts
                </Link>
            </div>
        )
    }

    if (!post) return null

    return (
        <article className="mx-auto max-w-4xl space-y-6">
            <Link
                to="/posts"
                className="inline-flex text-sm font-medium text-indigo-300 hover:text-indigo-200"
            >
                ← Back to posts
            </Link>

            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/20">
                {post.imageUrl && (
                    <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="h-80 w-full object-cover"
                    />
                )}

                <div className="space-y-6 p-6 sm:p-8">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            {post.title}
                        </h1>
                        <p className="text-slate-400">
                            Version {post.version} · {post.difficulty}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {post.tags?.map(tag => (
                            <span
                                key={tag}
                                className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-white">Short description</h2>
                        <p className="leading-7 text-slate-300">{post.description}</p>
                    </div>

                    {post.content && (
                        <div className="space-y-4 border-t border-slate-800 pt-6">
                            <h2 className="text-xl font-semibold text-white">Details</h2>
                            <p className="whitespace-pre-line leading-7 text-slate-300">
                                {post.content}
                            </p>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-4 border-t border-slate-800 pt-6 text-sm text-slate-400">
                        <span>
                            Created: {post.createdAt ? new Date(post.createdAt).toLocaleString() : '—'}
                        </span>
                        <span>
                            Updated: {post.updatedAt ? new Date(post.updatedAt).toLocaleString() : '—'}
                        </span>
                    </div>

                    <div className="border-t border-slate-800 pt-6">
                        <button
                            onClick={handleDelete}
                            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-500 active:bg-red-700"
                        >
                            Delete Post
                        </button>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default PostDetailPage