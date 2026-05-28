import { useEffect, useMemo, useState } from 'react'
import postsService from '../services/posts'
import PostCard from '../components/Postcard'
import SearchBar from '../components/Searchbar'

function PostsPage() {
  const [posts, setPosts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState('')
  const [tagFilter, setTagFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const data = await postsService.getAllPosts()
        setPosts(data)
      } catch (err) {
        setError('Failed to load posts')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

      const matchesDifficulty = difficultyFilter
        ? post.difficulty === difficultyFilter
        : true

      const matchesTag = tagFilter
        ? post.tags?.some(tag => tag.toLowerCase().includes(tagFilter.toLowerCase()))
        : true

      return matchesSearch && matchesDifficulty && matchesTag
    })
  }, [posts, searchTerm, difficultyFilter, tagFilter])

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Posts</h1>
        <p className="text-slate-400">
          Search strategies, browse guides, and filter by tags or difficulty.
        </p>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        difficultyFilter={difficultyFilter}
        setDifficultyFilter={setDifficultyFilter}
        tagFilter={tagFilter}
        setTagFilter={setTagFilter}
      />

      {loading && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-300">
          Loading posts...
        </div>
      )}

      {error && !loading && (
        <div className="rounded-2xl border border-red-900/40 bg-red-950/40 p-6 text-red-200">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {!loading && !error && filteredPosts.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-300">
          No posts match your filters.
        </div>
      )}
    </section>
  )
}

export default PostsPage