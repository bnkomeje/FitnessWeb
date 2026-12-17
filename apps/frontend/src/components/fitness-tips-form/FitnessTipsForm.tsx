import { useState } from 'react'
import { useFormInput } from '../../hooks/useFormInput'

type FitnessTipsFormProps = {
  onAdd: (text: string) => Promise<void>
}

/** Keeps the draft if validation or saving fails. */
export default function FitnessTipsForm({ onAdd }: FitnessTipsFormProps) {
  const { value, setValue, clearValue } = useFormInput('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  /** Supports both the Add Tip button and the Enter key. */
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await onAdd(value)
      clearValue()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save this tip.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="fitness-tip">Add a personal fitness tip</label>
      <input
        id="fitness-tip"
        type="text"
        value={value}
        disabled={busy}
        onChange={event => setValue(event.target.value)}
        placeholder="Enter a fitness tip"
      />
      <button type="submit" disabled={busy}>{busy ? 'Saving...' : 'Add Tip'}</button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}
