const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

async function request(path, options = {}) {
  if (!API_URL) {
    throw new Error('API configuration is missing. Set VITE_API_URL in the frontend environment.')
  }

  const baseUrl = path.startsWith('/api/') ? API_URL.replace(/\/api$/, '') : API_URL

  let response
  try {
    response = await fetch(`${baseUrl}${path}`, { credentials: 'include', ...options })
  } catch {
    throw new Error('Unable to connect to the server. Please check that the backend is running.')
  }

  const result = await response.json().catch(() => null)
  if (!response.ok || result?.success !== true) {
    const error = new Error(result?.message || 'The request could not be completed.')
    error.errors = Array.isArray(result?.errors) ? result.errors : []
    throw error
  }
  return result
}

export function submitContact(payload) {
  return request('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function submitQuote(payload) {
  return request('/api/quote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}
