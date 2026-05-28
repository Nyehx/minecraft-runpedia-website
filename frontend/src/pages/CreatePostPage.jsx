import { useNavigate } from 'react-router-dom'
import postsService from '../services/posts'
import PostForm from '../components/PostForm'

function CreatePostPage() {
  const navigate = useNavigate()

  const handleCreatePost = async (newPost) => {
    try {
      const createdPost = await postsService.createPost(newPost)

      navigate(`/posts/${createdPost.id}`)
    } catch (error) {
      console.error(error)
      alert('Failed to create post')
    }
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Create Post
        </h1>

        <p className="text-slate-400">
          Add a new strategy, route note, or useful speedrun resource.
        </p>
      </div>

      <PostForm onSubmit={handleCreatePost} />
    </section>
  )
}

export default CreatePostPage