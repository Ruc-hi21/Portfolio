import { useState } from 'react'
import { profile } from '../data.js'

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const body = Object.fromEntries(new FormData(form))
    setStatus({ state: 'sending', message: 'Sending…' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Your message could not be sent. Email me directly instead.')
      form.reset()
      setStatus({ state: 'sent', message: 'Message sent. I’ll reply to your email soon.' })
    } catch (err) {
      const msg = err instanceof TypeError ? 'Your message could not be sent. Email me directly instead.' : err.message
      setStatus({ state: 'error', message: msg })
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="contact-intro">
        <h2 className="section-title">Say hi</h2>
        <p>
          Looking for an intern, a hackathon teammate, or someone to talk ML with? Send me a message, or find me here:
        </p>
        <ul className="contact-links">
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          {profile.links.map((l) => (
            <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
          ))}
        </ul>
      </div>

      <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
        <label>
          Your name
          <input name="name" required maxLength={100} autoComplete="name" />
        </label>
        <label>
          Your email
          <input name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
        <label>
          Message
          <textarea name="message" required minLength={5} maxLength={3000} rows={5} />
        </label>
        <label className="hp" aria-hidden="true">
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <button className="btn btn-primary" type="submit" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p className={`form-status form-status--${status.state}`} role="status" aria-live="polite">
          {status.state === 'error' ? (
            <>{status.message} <a href={`mailto:${profile.email}`}>{profile.email}</a></>
          ) : status.state === 'sent' ? status.message : ''}
        </p>
      </form>
    </section>
  )
}
