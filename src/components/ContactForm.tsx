'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { BUDGETS, PROJECT_TYPES, contactSchema, type ContactInput } from '@/lib/contact-schema'
import { sendContact } from '@/app/actions/contact'
import { cn } from '@/lib/utils'

const selectClass =
  'h-11 w-full appearance-none rounded-md border border-input bg-card px-3 text-[15px] outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 aria-invalid:border-destructive bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%235c5b57%27 stroke-width=%272%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] bg-[position:right_0.75rem_center] bg-no-repeat pr-9'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-[13px] text-destructive">
      {message}
    </p>
  )
}

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
  })

  const onSubmit = (values: ContactInput) => {
    setServerError(null)
    startTransition(async () => {
      const res = await sendContact(values)
      if (res.ok) {
        setSent(true)
        reset()
      } else {
        setServerError(res.error)
      }
    })
  }

  if (sent) {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
        <CheckCircle2 className="size-10 text-emerald-600" aria-hidden />
        <h3 className="mt-4 text-2xl font-semibold">Message sent</h3>
        <p className="mt-2 max-w-sm text-muted-foreground">
          Thanks for the details. I&rsquo;ll read them and reply by email with next steps.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-2xl border bg-card p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            autoComplete="name"
            className="mt-2 h-11"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            className="mt-2 h-11"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
        <div>
          <Label htmlFor="projectType">What do you need?</Label>
          <select
            id="projectType"
            defaultValue=""
            className={cn(selectClass, 'mt-2')}
            aria-invalid={!!errors.projectType}
            aria-describedby={errors.projectType ? 'projectType-error' : undefined}
            {...register('projectType')}
          >
            <option value="" disabled>
              Choose one
            </option>
            {PROJECT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <FieldError id="projectType-error" message={errors.projectType?.message} />
        </div>
        <div>
          <Label htmlFor="budget">Budget</Label>
          <select
            id="budget"
            defaultValue=""
            className={cn(selectClass, 'mt-2')}
            aria-invalid={!!errors.budget}
            aria-describedby={errors.budget ? 'budget-error' : undefined}
            {...register('budget')}
          >
            <option value="" disabled>
              Choose a range
            </option>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <FieldError id="budget-error" message={errors.budget?.message} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">About your project</Label>
          <Textarea
            id="message"
            rows={5}
            className="mt-2 min-h-32"
            placeholder="What are you building, who is it for, and when do you need it?"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
            {...register('message')}
          />
          <FieldError id="message-error" message={errors.message?.message} />
        </div>
        <div className="hidden" aria-hidden>
          <label htmlFor="website">Website</label>
          <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
        </div>
      </div>

      {serverError && (
        <p role="alert" className="mt-5 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button type="submit" size="lg" disabled={pending} className="mt-6 w-full sm:w-auto">
        {pending && <Loader2 className="animate-spin" aria-hidden />}
        {pending ? 'Sending…' : 'Send project details'}
      </Button>
    </form>
  )
}
