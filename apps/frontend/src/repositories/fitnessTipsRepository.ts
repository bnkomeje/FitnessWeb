import type { FitnessTip } from '../types/FitnessTip'

const API_URL = `${import.meta.env.VITE_API_URL}/fitness-tips`

/** Sends the current session token only to the configured API. */
async function request(method: string, token: string | null, id?: number, text?: string) {
  if (!token && method !== 'GET') throw new Error('Please log in first.')

  const headers = new Headers()
  if (token) headers.set('Authorization', `Bearer ${token}`)
  if (text !== undefined) headers.set('Content-Type', 'application/json')

  const url = id === undefined ? API_URL : `${API_URL}/${id}`
  const response = await fetch(url, {
    method,
    headers,
    cache: 'no-store',
    credentials: 'omit',
    body: text === undefined ? undefined : JSON.stringify({ text })
  })

  if (response.status === 401) throw new Error('Please log in again.')
  if (response.status === 404) throw new Error('This tip is no longer available.')
  if (!response.ok) throw new Error('Could not complete the fitness tips request.')
  return response
}

/** Guests get general tips. Signed-in users also get their own tips. */
export async function getFitnessTips(token: string | null = null): Promise<FitnessTip[]> {
  const response = await request('GET', token)
  return response.json()
}

/** The backend gets the owner from Clerk, so only the text is sent. */
export async function addFitnessTip(text: string, token: string): Promise<FitnessTip> {
  const response = await request('POST', token, undefined, text)
  return response.json()
}

/** Returns the saved version of a personal tip. */
export async function updateFitnessTip(id: number, text: string, token: string): Promise<FitnessTip> {
  const response = await request('PUT', token, id, text)
  return response.json()
}

/** A successful delete has no response body. */
export async function deleteFitnessTip(id: number, token: string): Promise<void> {
  await request('DELETE', token, id)
}
