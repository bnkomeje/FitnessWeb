/** General tips have no owner. Personal tips have a database user ID. */
export type FitnessTip = {
  id: number
  text: string
  userId: number | null
}
