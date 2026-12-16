import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { email, profiles } from './profile'

const service = import.meta.env.VITE_EMAILJS_SERVICE_ID
const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const canSend = Boolean(service && template && publicKey)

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
    const params = Object.fromEntries(new FormData(form))
    for (const key of Object.keys(params)) params[key] = params[key].trim()
    const { user_name, user_email, message } = params
    if (!user_name || !message) {
      setNotice('Please enter your name and a message.')
      return
    }

    if (!canSend) {
      const subject = encodeURIComponent('Portfolio enquiry from ' + user_name)
      const body = encodeURIComponent(message + '\n\n' + user_name + '\n' + user_email)
      window.location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + body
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
      setNotice('I couldn’t receive your message. Please send it to ' + email + ' instead.')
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
      <form className="reveal" onSubmit={submit}>
        <label>Name<input required name="user_name" autoComplete="name" maxLength={100} /></label>
        <label>Email<input required type="email" name="user_email" autoComplete="email" maxLength={254} /></label>
        <label>Message<textarea required name="message" maxLength={1500} rows={4} placeholder="Tell me about the role or project…" /></label>
        <button className="button primary" type="submit" disabled={sending}>
          {sending ? 'Sending…' : canSend ? 'Send message' : 'Open email draft'} <Send size={17} />
        </button>
        <p role="status">{notice}</p>
      </form>
    </section>
  )
}
