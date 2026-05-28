import axios from 'axios'

const baseUrl = '/api/posts'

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

const deletePost = async (id) => {
  const response = await axios.delete(`${baseUrl}/${id}`)
  return response.data
}

export default {
  getAllPosts,
  getPostById,
  createPost,
  deletePost,
}