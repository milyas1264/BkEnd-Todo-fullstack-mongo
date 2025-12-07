import axios from 'axios'
const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000' })
export const getTodos = () => API.get('/api/todos')
export const createTodo = (data) => API.post('/api/todos', data)
export const updateTodo = (id, data) => API.put(`/api/todos/${id}`, data)
export const deleteTodo = (id) => API.delete(`/api/todos/${id}`)
