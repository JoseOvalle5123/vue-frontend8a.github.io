import axios from 'axios'

const pokeApi = axios.create({
  baseURL: 'https://127.0.0.1:8000',
  withCredentials: true,
})

export default pokeApi
