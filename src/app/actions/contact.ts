'use server'

import { Resend } from 'resend'
import { contactSchema, type ContactInput } from '@/lib/contact-schema'
import { PERSON } from '@/lib/site'

export type ContactResult = { ok: true } | { ok: false; error: string }

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export async function sendContact(input: ContactInput): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: 'Please check the form and try again.' }

  const data = parsed.data
  // Bots fill the hidden field: pretend success, send nothing.
  if (data.website) return { ok: true }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set')
    return { ok: false, error: `The form is not connected yet. Please email ${PERSON.email} directly.` }
  }

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
    to: process.env.CONTACT_TO_EMAIL || PERSON.email,
    replyTo: data.email,
    subject: `New project enquiry: ${data.projectType} from ${data.name}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Project: ${data.projectType}`,
      `Budget: ${data.budget}`,
      '',
      data.message,
    ].join('\n'),
    html: `
      <h2 style="font-family:sans-serif">New project enquiry</h2>
      <table style="font-family:sans-serif;font-size:14px">
        <tr><td><b>Name</b></td><td>${escape(data.name)}</td></tr>
        <tr><td><b>Email</b></td><td>${escape(data.email)}</td></tr>
        <tr><td><b>Project</b></td><td>${escape(data.projectType)}</td></tr>
        <tr><td><b>Budget</b></td><td>${escape(data.budget)}</td></tr>
      </table>
      <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escape(data.message)}</p>`,
  })

  if (error) {
    console.error('Resend error', error)
    return { ok: false, error: `Sending failed. Please email ${PERSON.email} directly.` }
  }
  return { ok: true }
}
