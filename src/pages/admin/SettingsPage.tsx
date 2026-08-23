import { useState, type FormEvent } from 'react'
import { useStore } from '../../store/StoreContext'
import { useToast } from '../../components/Toast'

export function SettingsPage() {
  const { data, updateSettings } = useStore()
  const { push } = useToast()
  const [form, setForm] = useState(() => ({ ...data.settings }))
  const [saved, setSaved] = useState(false)

  function onSave(e: FormEvent) {
    e.preventDefault()
    updateSettings(form)
    setSaved(true)
    push('Settings saved')
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h1>Settings</h1>
          <p>Global public-site copy and online counter baseline.</p>
        </div>
        {saved ? <span className="badge ok">Saved</span> : null}
      </header>

      <form className="admin-card grid-2" onSubmit={onSave}>
        <label>
          Site name
          <input
            value={form.siteName}
            onChange={(e) => {
              setForm({ ...form, siteName: e.target.value })
              setSaved(false)
            }}
          />
        </label>
        <label>
          Developer credit
          <input
            value={form.developerCredit}
            onChange={(e) => {
              setForm({ ...form, developerCredit: e.target.value })
              setSaved(false)
            }}
          />
        </label>
        <label className="full">
          Luck message (Urdu/English)
          <input
            value={form.luckMessage}
            onChange={(e) => {
              setForm({ ...form, luckMessage: e.target.value })
              setSaved(false)
            }}
          />
        </label>
        <label>
          Online baseline
          <input
            type="number"
            min={0}
            value={form.onlineBase}
            onChange={(e) => {
              setForm({ ...form, onlineBase: Number(e.target.value) || 0 })
              setSaved(false)
            }}
          />
        </label>
        <div className="align-end">
          <button type="submit" className="btn">
            Save settings
          </button>
        </div>
      </form>
    </div>
  )
}
