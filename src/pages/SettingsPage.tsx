import { useState } from 'react'
import type { FormEvent } from 'react'
import './SettingsPage.css'

type SettingsForm = {
  displayName: string
  email: string
  language: string
  timezone: string
  emailNotifications: boolean
  marketingEmails: boolean
}

const defaultSettings: SettingsForm = {
  displayName: '',
  email: '',
  language: 'en',
  timezone: 'UTC',
  emailNotifications: true,
  marketingEmails: false,
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsForm>(defaultSettings)
  const [saved, setSaved] = useState(false)

  function handleChange<K extends keyof SettingsForm>(
    key: K,
    value: SettingsForm[K],
  ) {
    setSettings((current) => ({ ...current, [key]: value }))
    setSaved(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(true)
  }

  function handleReset() {
    setSettings(defaultSettings)
    setSaved(false)
  }

  return (
    <main className="settings-page">
      <header className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account preferences and notification settings.</p>
      </header>

      <form className="settings-form" onSubmit={handleSubmit} onReset={handleReset}>
        <section className="settings-section">
          <h2>Profile</h2>
          <div className="field">
            <label htmlFor="displayName">Display name</label>
            <input
              id="displayName"
              type="text"
              value={settings.displayName}
              onChange={(event) => handleChange('displayName', event.target.value)}
              placeholder="Jane Doe"
              autoComplete="name"
            />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={settings.email}
              onChange={(event) => handleChange('email', event.target.value)}
              placeholder="jane@example.com"
              autoComplete="email"
              required
            />
          </div>
        </section>

        <section className="settings-section">
          <h2>Preferences</h2>
          <div className="field">
            <label htmlFor="language">Language</label>
            <select
              id="language"
              value={settings.language}
              onChange={(event) => handleChange('language', event.target.value)}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="timezone">Timezone</label>
            <select
              id="timezone"
              value={settings.timezone}
              onChange={(event) => handleChange('timezone', event.target.value)}
            >
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern Time</option>
              <option value="America/Chicago">Central Time</option>
              <option value="America/Los_Angeles">Pacific Time</option>
              <option value="Asia/Kolkata">India Standard Time</option>
            </select>
          </div>
        </section>

        <section className="settings-section">
          <h2>Notifications</h2>
          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(event) =>
                handleChange('emailNotifications', event.target.checked)
              }
            />
            <span>
              <strong>Email notifications</strong>
              <small>Receive updates about your account activity.</small>
            </span>
          </label>
          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={settings.marketingEmails}
              onChange={(event) =>
                handleChange('marketingEmails', event.target.checked)
              }
            />
            <span>
              <strong>Marketing emails</strong>
              <small>Get product news, tips, and special offers.</small>
            </span>
          </label>
        </section>

        <div className="settings-actions">
          <button type="reset" className="button button-secondary">
            Reset
          </button>
          <button type="submit" className="button button-primary">
            Save changes
          </button>
        </div>

        {saved && (
          <p className="settings-status" role="status">
            Settings saved successfully.
          </p>
        )}
      </form>
    </main>
  )
}
