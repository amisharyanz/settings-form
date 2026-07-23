import { z } from 'zod'

export const settingsSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  darkMode: z.boolean(),
  language: z.enum(['english', 'hindi']),
})

export type SettingsFormValues = z.infer<typeof settingsSchema>

export const defaultSettingsValues: SettingsFormValues = {
  fullName: '',
  email: '',
  darkMode: false,
  language: 'english',
}
