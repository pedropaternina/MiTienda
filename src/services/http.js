function joinUrl(baseUrl, path) {
  const base = (baseUrl ?? '').toString().trim()
  const p = (path ?? '').toString().trim()

  if (!base) return p
  if (!p) return base

  const baseClean = base.endsWith('/') ? base.slice(0, -1) : base
  const pathClean = p.startsWith('/') ? p : `/${p}`
  return `${baseClean}${pathClean}`
}

async function parseBody(response) {
  const contentType = response.headers.get('content-type') || ''
  const isJson = contentType.includes('application/json')

  if (isJson) {
    try {
      return await response.json()
    } catch {
      return null
    }
  }

  const text = await response.text().catch(() => '')
  return text || null
}

export function createHttpClient({
  baseUrl = import.meta.env?.VITE_API_BASE_URL ?? '',
  defaultHeaders = {},
} = {}) {
  return {
    baseUrl,

    async request(path, { method = 'GET', headers = {}, body } = {}) {
      const url = joinUrl(baseUrl, path)

      const init = {
        method,
        headers: {
          ...defaultHeaders,
          ...headers,
        },
      }

      const token = localStorage.getItem('token')
      if (token) {
        init.headers.Authorization = `Token ${token}`
      }

      if (body !== undefined) {
        init.headers['content-type'] = init.headers['content-type'] ?? 'application/json'
        init.body =
          init.headers['content-type'].includes('application/json') && typeof body !== 'string'
            ? JSON.stringify(body)
            : body
      }

      const response = await fetch(url, init)
      const data = await parseBody(response)

      if (!response.ok) {
        const error = new Error(`HTTP ${response.status}`)
        error.status = response.status
        error.data = data
        error.url = url
        throw error
      }

      return { status: response.status, data, url }
    },
  }
}
