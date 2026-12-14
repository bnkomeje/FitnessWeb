import { useState } from 'react'

type FitnessTipItemProps = {
  tip: string
  onRemove: () => Promise<void>
  onEdit: (text: string) => Promise<void>
}

/** Displays one personal tip and keeps edits separate until saved. */
export default function FitnessTipItem({ tip, onRemove, onEdit }: FitnessTipItemProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(tip)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  /** Blocks repeat clicks and shows errors next to the affected tip. */
  async function run(action: () => Promise<void>) {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await action()
      setEditing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not change this tip.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <li>
      {editing ? (
        <>
          <input aria-label="Edit fitness tip" value={draft} disabled={busy}
            onChange={event => setDraft(event.target.value)} />
          <button type="button" disabled={busy} onClick={() => run(() => onEdit(draft))}>Save</button>
          <button type="button" disabled={busy} onClick={() => {
            setError('')
            setEditing(false)
          }}>Cancel</button>
        </>
      ) : (
        <>
          <span>{tip}</span>
          <button type="button" disabled={busy} onClick={() => {
            setDraft(tip)
            setError('')
            setEditing(true)
          }}>Edit</button>
          <button type="button" disabled={busy} onClick={() => run(onRemove)}>Remove</button>
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </li>
  )
}
