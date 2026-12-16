import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { email, profiles } from './profile'

const service = import.meta.env.VITE_EMAILJS_SERVICE_ID
const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const canSend = Boolean(service && template && publicKey)

function draftLink({ user_name, user_email, message }) {
  const subject = encodeURIComponent('Portfolio enquiry from ' + user_name)
  const body = encodeURIComponent(message + '\n\n' + user_name + '\n' + user_email)
  return 'mailto:' + email + '?subject=' + subject + '&body=' + body
}

export default function Contact() {
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')
  const [copied, setCopied] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied('Email copied')
    } catch {
      setCopied('Select the email address to copy it.')
    }
    window.setTimeout(() => setCopied(''), 3000)
  }

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const user_name = data.get('user_name').trim()
    const user_email = data.get('user_email').trim()
    const message = data.get('message').trim()
    if (!user_name || !user_email || !message) {
      setNotice('Please enter your name and a message.')
      return
    }

    // The Contact Us template uses name/email in its headers and user_* in the body.
    const params = { user_name, user_email, message, name: user_name, email: user_email }
    if (!canSend) {
      window.location.href = draftLink(params)
      setNotice('Send the draft in your email app. If it didn’t open, copy my address and email me directly.')
      return
    }

    setSending(true)
    setNotice('')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(service, template, params, { publicKey })
      form.reset()
      setNotice('Message sent. Thanks for reaching out!')
    } catch {
      setNotice(<>Delivery failed. Your message is still here. <a className="gold" href={draftLink(params)}>Open it in your email app</a> to send it directly.</>)
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="wrap chapter contact">
      <div className="reveal">
        <div className="availability"><span />Available for work</div>
        <h2>Get in <span className="gold">touch.</span></h2>
        <p>I’m looking for a software engineering internship or a full-time role. I’m available to work on site in Noida and Delhi NCR.</p>
        <div className="email">
          <a href={'mailto:' + email}>{email}</a>
          <button type="button" onClick={copyEmail} aria-label="Copy email address">
            {copied === 'Email copied' ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <span role="status">{copied}</span>
        </div>
        <div className="profile-links">
          <a className="link" href={profiles.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={17} /></a>
          <a className="link" href={profiles.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <form className="reveal" onSubmit={submit} onInput={() => setNotice('')} aria-busy={sending}>
        <label>Name<input required readOnly={sending} name="user_name" autoComplete="name" maxLength={100} /></label>
        <label>Email<input required readOnly={sending} type="email" name="user_email" autoComplete="email" maxLength={254} /></label>
        <label>Message<textarea required readOnly={sending} name="message" maxLength={1500} rows={4} placeholder="Tell me about the role or project…" /></label>
        <button className="button primary" type="submit" disabled={sending}>
          {sending ? 'Sending…' : canSend ? 'Send message' : 'Open email draft'} <Send size={17} />
        </button>
        <p role="status">{notice}</p>
      </form>
    </section>
  )
}
