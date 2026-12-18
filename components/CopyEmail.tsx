'use client'
import { useRef, useState } from 'react'
export function CopyEmail({ email }: { email: string }) {
  const link = useRef<HTMLAnchorElement>(null)
  const [message, status] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      status('Email copied!')
    } catch {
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
      <span className="feedback" role="status">
        {message}
      </span>
    </>
  )
}
