import { useState } from 'react'

function PostForm({ onSubmit }) {
    const [title, setTitle] = useState('')
    const [version, setVersion] = useState('1.16')
    const [difficulty, setDifficulty] = useState('beginner')
    const [tags, setTags] = useState('')
    const [description, setDescription] = useState('')
    const [imageUrl, setImageUrl] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        const newPost = {
            title,
            version,
            difficulty,
            tags: tags
                .split(',')
                .map(tag => tag.trim())
                .filter(Boolean),
            description,
            imageUrl,
        }

        onSubmit(newPost)

        setTitle('')
        setVersion('1.16')
        setDifficulty('beginner')
        setTags('')
        setDescription('')
        setImageUrl('')
    }

    const fieldClass =
        'w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-500'

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg shadow-black/20"
        >
            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={fieldClass}
                    placeholder="e.g. Safe Bastion Route"
                    required
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={`${fieldClass} min-h-40 resize-y`}
                    placeholder="Explain the strategy in a few paragraphs..."
                    required
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">Tags</label>
                    <input
                        type="text"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        className={fieldClass}
                        placeholder="bastion, rsg, nether"
                    />
                    <p className="mt-2 text-xs text-slate-500">Separate tags with commas.</p>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">Image URL</label>
                    <input
                        type="text"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        className={fieldClass}
                        placeholder="https://..."
                    />
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">Version</label>
                    <select
                        value={version}
                        onChange={(e) => setVersion(e.target.value)}
                        className={fieldClass}
                    >
                        <option value="1.16.1">1.16.1</option>
                        <option value="Pre 1.8">Pre 1.8</option>
                        <option value="1.8">1.8</option>
                        <option value="1.9-1.15">1.9-1.15</option>
                        <option value="1.20+">1.20+</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">Difficulty</label>
                    <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        className={fieldClass}
                    >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                    </select>
                </div>
            </div>

            <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 active:bg-indigo-700"
            >
                Create Post
            </button>
        </form>
    )
}

export default PostForm