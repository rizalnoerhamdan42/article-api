import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE,
    timeout: 5000
})

export default {
    getPosts(status = 'published') { return axiosInstance.get(`/posts?status=${status}`) },
    getPost(id) { return axiosInstance.get(`/posts/${id}`) },
    createPost(payload) { return axiosInstance.post('/posts', payload) },
    updatePost(id, payload) { return axiosInstance.put(`/posts/${id}`, payload) },
    trashPost(id) { return axiosInstance.delete(`/posts/${id}`) },
    restorePost(id) { return axiosInstance.post(`/posts/${id}/restore`) }
}
