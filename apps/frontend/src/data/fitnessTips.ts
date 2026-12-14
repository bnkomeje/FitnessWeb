
import type { FitnessTip } from '../types/FitnessTip'

/**
 * Default fitness tips available to all users.
 * A null userId indicates a general fitness tip.
 */
export const fitnessTips: FitnessTip[] = [
  { id: 1, text: 'Stay hydrated throughout the day', userId: null },
  { id: 2, text: 'Warm up before exercising', userId: null },
  { id: 3, text: 'Get enough sleep every night', userId: null },
  { id: 4, text: 'Exercise regularly', userId: null },
  { id: 5, text: 'Eat healthy and balanced meals', userId: null },
  { id: 6, text: 'Take rest days between workouts', userId: null },
  { id: 7, text: 'Stretch after exercising', userId: null },
  { id: 8, text: 'Start with light exercises', userId: null },
  { id: 9, text: 'Set realistic fitness goals', userId: null },
  { id: 10, text: 'Stay consistent with your workouts', userId: null }
]
