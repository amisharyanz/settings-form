import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  defaultSettingsValues,
  settingsSchema,
  type SettingsFormValues,
} from './settingsSchema'
import './SettingsPage.css'

const SAVE_DELAY_MS = 800

export function SettingsPage() {
  const [successMessage, setSuccessMessage] = useState('')

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaultSettingsValues,
    mode: 'onSubmit',
  })

  const onSubmit = async () => {
    setSuccessMessage('')

    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, SAVE_DELAY_MS)
    })

    setSuccessMessage('Settings saved successfully.')
  }

  return (
    <main className="settings-page">
      <h1>Settings</h1>

      {successMessage ? (
        <p className="settings-success" role="status" aria-live="polite">
          {successMessage}
        </p>
      ) : null}

      <form
        className="settings-form"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="settings-field">
          <label htmlFor="fullName">Full Name</label>
          <Controller
            name="fullName"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                id="fullName"
                type="text"
                autoComplete="name"
                aria-invalid={errors.fullName ? true : undefined}
                aria-describedby={
                  errors.fullName ? 'fullName-error' : undefined
                }
              />
            )}
          />
          {errors.fullName ? (
            <p
              id="fullName-error"
              className="settings-error"
              role="alert"
            >
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div className="settings-field">
          <label htmlFor="email">Email Address</label>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
            )}
          />
          {errors.email ? (
            <p id="email-error" className="settings-error" role="alert">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="settings-field settings-field--inline">
          <Controller
            name="darkMode"
            control={control}
            render={({ field: { value, onChange, onBlur, name, ref } }) => (
              <>
                <input
                  id="darkMode"
                  name={name}
                  ref={ref}
                  type="checkbox"
                  checked={value}
                  onChange={(event) => onChange(event.target.checked)}
                  onBlur={onBlur}
                />
                <label htmlFor="darkMode">Dark Mode</label>
              </>
            )}
          />
        </div>

        <div className="settings-field">
          <label htmlFor="language">Language</label>
          <Controller
            name="language"
            control={control}
            render={({ field }) => (
              <select {...field} id="language">
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
              </select>
            )}
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save'}
        </button>
      </form>
    </main>
  )
}

export default SettingsPage
