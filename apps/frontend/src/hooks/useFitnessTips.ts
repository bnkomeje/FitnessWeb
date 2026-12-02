import { useEffect, useState } from 'react'
import type { FitnessTip } from '../types/FitnessTip'
import {
  loadFitnessTips,
  createFitnessTip,
  editFitnessTip,
  removeFitnessTip
} from '../services/fitnessTipsService'

/**
 * Manages fitness tips for the page
 */
export function useFitnessTips() {
  const [tips, setTips] = useState<FitnessTip[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    loadFitnessTips()
      .then(setTips)
      .catch(() => setError('Failed to load fitness tips'))
  }, [])

  /**
   * Adds a fitness tip
   */
  const addTip = async (text: string) => {
    await createFitnessTip(text)
    setTips(await loadFitnessTips())
  }

  /**
   * Updates a fitness tip
   */
  const updateTip = async (id: number, text: string) => {
    await editFitnessTip(id, text)
    setTips(await loadFitnessTips())
  }

  /**
   * Removes a fitness tip
   */
  const deleteTip = async (id: number) => {
    await removeFitnessTip(id)
    setTips(await loadFitnessTips())
  }

  return { tips, error, addTip, updateTip, deleteTip }
}