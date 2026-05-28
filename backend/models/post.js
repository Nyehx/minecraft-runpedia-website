const mongoose = require('mongoose')

mongoose.set('strictQuery', false)


const url = process.env.MONGODB_URI

console.log('connecting to', url)
mongoose.connect(url, { family: 4 })

    .then(result => {
        console.log('connected to MongoDB')
    })
    .catch(error => {
        console.log('error connecting to MongoDB:', error.message)
    })

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        version: {
            type: String,
            required: true,
        },

        difficulty: {
            type: String,
            required: true,
        },

        tags: [String],

        description: {
            type: String,
            required: true,
        },

        imageUrl: {
            type: String,
            default: '',
        },
        
        content: {
            type: String,
            required: true,
        }
    },
    {
        timestamps: true,
    }
)

postSchema.set('toJSON', {
    transform: (document, returnedObject) => {
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
})


module.exports = mongoose.model('Post', postSchema)