import axios from "axios";

const API = "http://localhost:5005/api/todos";

export const getTodos = () => axios.get(API);

export const getTodo = (id) => axios.get(`${API}/${id}`);

export const createTodo = (todo) => axios.post(API, todo);

export const updateTodo = (id, todo) =>
  axios.put(`${API}/${id}`, todo);

export const toggleTodo = (id) =>
  axios.patch(`${API}/${id}`);

export const deleteTodo = (id) =>
  axios.delete(`${API}/${id}`);