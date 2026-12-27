const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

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
export async function postJson(path, body) {
  const response = await fetch(API_URL + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const fields = Object.values(data.errors ?? {}).join(', ')
    throw new Error(fields || data.detail || 'We could not place your order. Please try again.')
  }
  return data
}