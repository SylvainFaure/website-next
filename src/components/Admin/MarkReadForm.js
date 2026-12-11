'use client'

import { useActionState } from 'react'
import { markBookReadAction } from '@/app/admin/actions/books'

// Inline on a private-shelf book: publishes it in the year given (empty = "earlier").
const MarkReadForm = ({ id }) => {
  const [state, formAction, pending] = useActionState(markBookReadAction, null)
  const currentYear = new Date().getFullYear()

  return (
    <form action={formAction} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <input
        type="number"
        name="year"
        min={1900}
        max={currentYear + 1}
        defaultValue={currentYear}
        placeholder="earlier"
        aria-label="Year read (empty = earlier)"
        title="Year read (empty = earlier)"
        className="w-20 rounded-md px-2 py-1 text-sm bg-[rgba(31,41,53,0.55)] border border-[rgba(240,240,201,0.25)] text-text outline-none focus:border-[rgba(242,187,5,0.6)]"
      />
      <button type="submit" disabled={pending} className="text-sm font-semibold hover:underline disabled:opacity-50">
        {pending ? 'Saving…' : 'Mark as read'}
      </button>
      {state?.error && <span className="text-xs text-contrast">{state.error}</span>}
    </form>
  )
}

export default MarkReadForm
