import { useState } from 'react'

const STORAGE_KEY = 'fixit-waitlist-emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  try {
    const storedEmails = window.localStorage.getItem(STORAGE_KEY)
    if (storedEmails === null) {
      return { emails: [], failed: false }
    }

    const emails = JSON.parse(storedEmails)
    if (!Array.isArray(emails) || emails.some((email) => typeof email !== 'string')) {
      throw new Error('Stored waitlist data is invalid')
    }

    return { emails, failed: false }
  } catch {
    return { emails: [], failed: true }
  }
}

function Waitlist({ content }) {
  const [stored, setStored] = useState(readEmails)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(
    stored.failed ? { type: 'error', text: content.storageError } : null,
  )

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback({ type: 'error', text: content.error })
      return
    }

    try {
      const current = readEmails()
      if (current.failed) {
        throw new Error('Could not read waitlist data')
      }

      const exists = current.emails.some(
        (savedEmail) => savedEmail.toLowerCase() === normalizedEmail.toLowerCase(),
      )
      const emails = exists ? current.emails : [...current.emails, normalizedEmail]

      if (!exists) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(emails))
      }

      setStored({ emails, failed: false })
      setFeedback({ type: 'success', text: content.done })
      setEmail('')
    } catch {
      setFeedback({ type: 'error', text: content.storageError })
    }
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-inner section-shell">
        <div className="waitlist-decoration waitlist-decoration-one" />
        <div className="waitlist-decoration waitlist-decoration-two" />
        <span className="waitlist-icon" aria-hidden="true">
          <span>✦</span>
        </span>
        <p className="eyebrow">{content.eyebrow}</p>
        <h2>{content.title}</h2>
        <p className="waitlist-description">{content.description}</p>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="waitlist-email">{content.emailLabel}</label>
          <div className="waitlist-form-row">
            <input
              id="waitlist-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={content.placeholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit">{content.submit}</button>
          </div>
        </form>
        {feedback && (
          <p
            className={`waitlist-feedback waitlist-feedback-${feedback.type}`}
            role={feedback.type === 'error' ? 'alert' : 'status'}
          >
            {feedback.text}
          </p>
        )}
        <p className="waitlist-count">
          {content.count.replace('{count}', String(stored.emails.length))}
        </p>
      </div>
    </section>
  )
}

export default Waitlist
