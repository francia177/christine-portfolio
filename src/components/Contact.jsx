import { useState } from 'react'
import { Mail, Github, Linkedin } from 'lucide-react'
import { profile } from '../data'
import { Socials } from './shared'

const empty = { name: '', email: '', subject: '', message: '' }
const fields = [['name', 'Full Name', 'text'], ['email', 'Email Address', 'email'], ['subject', 'Subject', 'text'], ['message', 'Message']]

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const change = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
    setStatus('')
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = {}
    fields.forEach(([key, label]) => { if (!values[key].trim()) found[key] = `Enter your ${label.toLowerCase()}.` })
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) found.email = 'Enter a valid email, like name@example.com.'
    setErrors(found)
    if (Object.keys(found).length) return setStatus('')
    if (!profile.formEndpoint) return setStatus('unconfigured')
    setStatus('sending')
    try {
      const res = await fetch(profile.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
      if (!res.ok) throw new Error()
      setValues(empty)
      setStatus('sent')
    } catch { setStatus('failed') }
  }

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(`${values.message}\n\n${values.name} (${values.email})`)}`
  const contacts = [[Mail, 'Email', profile.email, `mailto:${profile.email}`], [Github, 'GitHub', profile.github, profile.github], [Linkedin, 'LinkedIn', profile.linkedin, profile.linkedin]]

  return (
    <section id="contact" className="bg-alt py-24">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="h2">Let's Work Together</h2>
          <p className="mb-8 text-muted">Have a project, internship, or question in mind? Send me a message.</p>
          <ul className="mb-8 space-y-5">
            {contacts.map(([Icon, label, value, href]) => (
              <li key={label} className="flex items-center gap-4">
                <Icon className="shrink-0 text-violet" />
                <div className="min-w-0 break-all"><p className="text-sm text-muted">{label}</p>
                  {value ? <a href={href} target="_blank" rel="noreferrer" className="hover:text-lilac">{value}</a> : <p>Not added yet</p>}
                </div>
              </li>
            ))}
          </ul>
          <Socials />
        </div>
        <form onSubmit={submit} noValidate className="card space-y-4">
          {fields.map(([key, label, type]) => {
            const Field = type ? 'input' : 'textarea'
            return (
              <div key={key}>
                <label htmlFor={key} className="mb-1 block text-sm">{label}</label>
                <Field id={key} name={key} type={type} rows={type ? undefined : 5} value={values[key]} onChange={change} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined}
                  className={`w-full rounded-xl border bg-bg px-4 py-3 ${errors[key] ? 'border-red-400' : 'border-violet/30'}`} />
                {errors[key] && <p id={`${key}-error`} className="mt-1 text-sm text-red-300">{errors[key]}</p>}
              </div>
            )
          })}
          <button disabled={status === 'sending'} className="btn w-full disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send Message'}</button>
          <div role="status">
            {status === 'sent' && <p className="text-green-300">Message sent. Thank you!</p>}
            {status === 'failed' && <p className="text-red-300">Message not sent. Try again or <a className="underline" href={mailto}>email me</a>.</p>}
            {status === 'unconfigured' && <p className="text-amber-300">Message not sent: no delivery service is set up yet. <a className="underline" href={mailto}>Open it in your email app</a>.</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
