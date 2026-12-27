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