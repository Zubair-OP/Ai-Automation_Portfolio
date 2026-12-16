import { z } from 'zod'

export const PROJECT_TYPES = ['Business website', 'Web app or SaaS MVP', 'AI features and automation', 'Something else'] as const
export const BUDGETS = ['Under $500', '$500 – $1,500', '$1,500 – $5,000', 'Over $5,000', 'Not sure yet'] as const

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80),
  email: z.email('Please enter a valid email address.').max(120),
  projectType: z.enum(PROJECT_TYPES, 'Please pick a project type.'),
  budget: z.enum(BUDGETS, 'Please pick a budget range.'),
  message: z
    .string()
    .trim()
    .min(20, 'A few more words, please: at least 20 characters.')
    .max(3000, 'Please keep it under 3,000 characters.'),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(0).optional(),
})

export type ContactInput = z.infer<typeof contactSchema>
