'use client'
import { useEffect, useRef, useState } from 'react'
export function CopyEmail({ email }: { email: string }) {
  const link = useRef<HTMLAnchorElement>(null)
  const [message, status] = useState('')
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(reset.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      if (!link.current) return
      status('Email copied!')
      document.dispatchEvent(new Event('emailcopied'))
      clearTimeout(reset.current)
      reset.current = setTimeout(() => status(''), 2600)
    } catch {
      clearTimeout(reset.current)
      if (link.current) {
        const range = document.createRange()
        range.selectNodeContents(link.current)
        const selection = getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
      }
      status('Copy unavailable. Copy the selected address manually.')
    }
  }
  return (
    <>
      <a ref={link} className="address" href={'mailto:' + email}>
        {email}
      </a>
      <button className="primary" onClick={copy}>
        Copy email
      </button>
      <span className="feedback" data-success={message === 'Email copied!' || undefined} role="status">
        {message}
      </span>
    </>
  )
}
