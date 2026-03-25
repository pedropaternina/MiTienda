import { createHttpClient } from './http'

const http = createHttpClient()

export function login({ username, password }, { path = '/api/login/' } = {}) {
  return http.request(path, { method: 'POST', body: { username, password } })
}

export function register(
  { username, lastname, email, password },
  { path = '/api/register/' } = {},
) {
  return http.request(path, { method: 'POST', body: { username, lastname, email, password } })
}
