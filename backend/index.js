const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()
const Post = require('./models/post')

const app = express()

morgan.token('body', (request) => {
    return request.method === 'POST' ? JSON.stringify(request.body) : ''
})

app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))
app.use(cors())
app.use(express.static('dist'))

app.get('/', (request, response) => {
    response.send('<h1>Hello World!</h1>')
})

app.get('/api/posts', (request, response, next) => {
    Post.find({})
        .then(posts => {
            response.json(posts)
        })
        .catch(error => next(error))
})

app.get('/info', (request, response) => {
    Post.countDocuments({}).then(count => {
        response.send(`Wiki has ${count} entries <br /> ${new Date().toString()}`)
    })
})

app.get('/api/posts/:id', (request, response, next) => {
    Post.findById(request.params.id)
        .then(post => {
            post ? response.json(post) : response.status(404).end()
        })
        .catch(error => next(error))
})

app.delete('/api/posts/:id', (request, response, next) => {
    Post.findByIdAndDelete(request.params.id)
        .then(() => {
            response.status(204).end()
        })
        .catch(error => next(error))
})

app.post('/api/posts', (request, response, next) => {
    const body = request.body

    console.log(body)

    if ( !body.title || !body.version || !body.difficulty || body.tags.length === 0 || !body.description || !body.content) {
        return response.status(400).json({
            error: 'Some post fields missing'
        })
    }

    const post = new Post({
        title: body.title,
        version: body.version,
        difficulty: body.difficulty,
        tags: body.tags,
        description: body.description,
        imageUrl: body.imageUrl,
        content: body.content,
    })

    post.save()
        .then(savedPost => {
            response.json(savedPost)
        })
        .catch(error => next(error))
})

app.put('/api/posts/:id', (request, response, next) => {
    const {title, version, difficulty, tags, description, imageUrl, content } = request.body

    Post.findById(request.params.id)
        .then(post => {
            if (!post) {
                return response.status(404).end()
            }

            post.title = title
            post.version = version
            post.difficulty = difficulty
            post.tags = tags
            post.description = description
            post.imageUrl = imageUrl
            post.content = content

            return post.save().then((updatedPost) => {
                response.json(updatedPost)
            })
        })
        .catch(error => next(error))
})

const errorHandler = (error, request, response, next) => {
    console.error(error.message)

    if (error.name === 'CastError') {
        return response.status(400).send({ error: 'malformatted id' })
    }

    if (error.name === 'ValidationError') {
        return response.status(400).json({
            error: error.message,
        })
    }

    next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})