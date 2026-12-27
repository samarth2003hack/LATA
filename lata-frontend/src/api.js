const API_URL = import.meta.env.VITE_API_URL ?? ''
export async function getJson(path, signal) {
  const response = await fetch(API_URL + path, { signal })
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }
  return response.json()
}

export function rupees(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
// Pass a token to send the request as a signed-in customer
export async function postJson(path, body, token) {
  const response = await fetch(API_URL + path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(body),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const fields = Object.values(data.errors ?? {}).join(', ')
    const error = new Error(fields || data.detail || 'We could not place your order. Please try again.')
    error.status = response.status
    throw error
  }
  return data
}
// Requests made by a signed-in customer
export async function userFetch(path, token, signal) {
  const response = await fetch(API_URL + path, {
    signal,
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) {
    const error = new Error(`Request failed: ${response.status}`)
    error.status = response.status
    throw error
  }
  return response.json()
}

export function basicAuth(email, password) {
  const bytes = new TextEncoder().encode(`${email}:${password}`)
  return `Basic ${btoa(String.fromCharCode(...bytes))}`
}

export async function adminFetch(path, auth, options = {}) {
  const response = await fetch(API_URL + path, {
    ...options,
    credentials: 'omit', // stops the browser from saving the password
    headers: { ...options.headers, Authorization: auth },
  })
  if (response.status === 401) throw new Error('Wrong email or password')
  if (response.status === 403) throw new Error('This account cannot open the admin page')
  if (response.status === 204) return null
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.detail || `Request failed: ${response.status}`)
  return data
}