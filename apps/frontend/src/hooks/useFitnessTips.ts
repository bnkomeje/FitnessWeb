import { useEffect, useState } from 'react'
import { useAuth } from '@clerk/react'
import type { FitnessTip } from '../types/FitnessTip'
import {
  loadFitnessTips,
  createFitnessTip,
  editFitnessTip,
  removeFitnessTip
} from '../services/fitnessTipsService'

/** Stops a signed-in request if Clerk cannot supply a session token. */
async function requireToken(getToken: () => Promise<string | null>) {
  const token = await getToken()
  if (!token) throw new Error('Please log in again.')
  return token
}

/** Keeps tips in memory for one session. The page resets this hook on account changes. */
export function useFitnessTips() {
  const { isLoaded, isSignedIn, getToken } = useAuth()
  const [tips, setTips] = useState<FitnessTip[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isLoaded) return
    let active = true

    /** Ignore a response if the visitor has already left this session. */
    async function load() {
      try {
        const token = isSignedIn ? await requireToken(getToken) : null
        const result = await loadFitnessTips(token)
        if (active) {
          setTips(result)
          setError('')
        }
      } catch {
        if (active) setError('Could not load tips. Refresh the page to try again.')
      } finally {
        if (active) setLoading(false)
      }
    }

    void load()
    return () => { active = false }
  }, [isLoaded, isSignedIn, getToken])

  /** Show the new tip only after the server has saved it. */
  async function addTip(text: string) {
    const tip = await createFitnessTip(text, await requireToken(getToken))
    setTips(current => [...current, tip])
  }

  /** Replace the matching tip with the server's updated version. */
  async function updateTip(id: number, text: string) {
    const saved = await editFitnessTip(id, text, await requireToken(getToken))
    setTips(current => current.map(tip => tip.id === id ? saved : tip))
  }

  /** Keep the tip visible if the server rejects the deletion. */
  async function deleteTip(id: number) {
    await removeFitnessTip(id, await requireToken(getToken))
    setTips(current => current.filter(tip => tip.id !== id))
  }

  return { tips, loading, error, addTip, updateTip, deleteTip }
}
