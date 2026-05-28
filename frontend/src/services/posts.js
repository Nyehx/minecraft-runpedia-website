import axios from 'axios'

const baseUrl = 'http://localhost:3001/api/posts'

const getAllPosts = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const getPostById = async (id) => {
  const response = await axios.get(`${baseUrl}/${id}`)
  return response.data
}

const createPost = async (newPost) => {
  const response = await axios.post(baseUrl, newPost)
  return response.data
}

export default {
  getAllPosts,
  getPostById,
  createPost,
}