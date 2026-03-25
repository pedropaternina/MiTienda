import { createHttpClient } from './http'

const http = createHttpClient()

export function getCategorias() {
  return http.request('api/categorias/')
}

export function createCategoria(data) {
  return http.request('api/categoria/crear/', { method: 'POST', body: data })
}

export function updateCategoria(pk, data) {
  return http.request(`api/categoria/${pk}/`, { method: 'PUT', body: data })
}

export function deleteCategoria(pk) {
  return http.request(`api/categoria/${pk}/delete/`, { method: 'DELETE' })
}
