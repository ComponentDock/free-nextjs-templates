'use client'

import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { Button } from '@free-nextjs-templates/ui'
import { CONTACT_INFO } from '../data'
import { contactSchema, fieldErrors, initialContact, type ContactValues } from '../lib/forms'
import { SectionHeading } from './SectionHeading'

const fieldClass =
  'h-[55px] w-full rounded border border-transparent bg-white px-4 text-sm text-ink outline-none transition-colors focus:border-brand'

/* Contact Us — the source splits the section into a "Get In Touch" form
   (col-lg-6, placeholders only, rows=10 textarea, orange Send Message
   button) on the LEFT and a white "Contact Info" card (col-lg-4 ml-auto,
   bg-white p-3 p-md-5) with plain label + value text on the RIGHT. The
   form validates per-field and shows a success message. */
export function Contact() {
  const [values, setValues] = useState<ContactValues>(initialContact)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({})
  const [confirmation, setConfirmation] = useState('')

  function handleChange(field: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = contactSchema.safeParse(values)
    if (!result.success) {
      setErrors(fieldErrors(result) as Partial<Record<keyof ContactValues, string>>)
      setConfirmation('')
      return
    }
    setConfirmation(`Thanks, ${result.data.firstName}! Your message has been sent.`)
    setValues(initialContact)
    setErrors({})
  }

  return (
    <section id="contact" className="bg-light py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          title="Contact Us"
          blurb="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        />
        <div className="grid gap-12 lg:grid-cols-5">
          <form onSubmit={handleSubmit} noValidate className="lg:col-span-3">
            <h3 className="font-display text-xl font-medium uppercase text-ink">Get In Touch</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {(
                [
                  {
                    key: 'firstName',
                    label: 'First name',
                    placeholder: 'First name',
                    type: 'text',
                  },
                  { key: 'lastName', label: 'Last name', placeholder: 'Last name', type: 'text' },
                ] as const
              ).map((field) => (
                <div key={field.key}>
                  <label
                    htmlFor={`contact-${field.key}`}
                    className="sr-only text-sm font-medium text-ink"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`contact-${field.key}`}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={values[field.key]}
                    onChange={(event) => handleChange(field.key, event.target.value)}
                    aria-invalid={errors[field.key] ? true : undefined}
                    className={fieldClass}
                  />
                  {errors[field.key] && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors[field.key]}</p>
                  )}
                </div>
              ))}
              <div className="sm:col-span-2">
                <label htmlFor="contact-email" className="sr-only text-sm font-medium text-ink">
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="Email address"
                  value={values.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  aria-invalid={errors.email ? true : undefined}
                  className={fieldClass}
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="sr-only text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={10}
                  placeholder="Write your message."
                  value={values.message}
                  onChange={(event) => handleChange('message', event.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  className="w-full rounded border border-transparent bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                )}
              </div>
            </div>
            <Button
              type="submit"
              className="mt-8 h-[55px] rounded border border-brand bg-brand px-8 font-medium uppercase tracking-wide text-white transition-colors hover:bg-transparent hover:text-brand"
            >
              <Send aria-hidden="true" className="h-4 w-4" />
              Send Message
            </Button>
            {confirmation && (
              <p
                role="status"
                className="mt-6 rounded border border-brand/30 bg-brand/10 px-4 py-3 text-sm font-medium text-brand-dark"
              >
                {confirmation}
              </p>
            )}
          </form>

          <div className="lg:col-span-2">
            {/* .bg-white.p-3.p-md-5 — the white Contact Info card. */}
            <div className="bg-white p-6 md:p-10">
              <h3 className="font-display text-xl font-medium uppercase text-ink">Contact Info</h3>
              <ul className="mt-6 space-y-5">
                {CONTACT_INFO.map((item) => (
                  <li key={item.label}>
                    <span className="block text-ink">{item.label}:</span>
                    <span className="text-smoke">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
