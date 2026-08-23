import { useState, type FormEvent } from 'react'
import type { Banner } from '../../data/seed'
import { useStore } from '../../store/StoreContext'
import { useToast } from '../../components/Toast'
import { uid } from '../../utils/time'
import { withBase } from '../../utils/base'

const PRESET_IMAGES = [
  '/banners/banner-1.png',
  '/banners/banner-2.png',
  '/banners/banner-3.png',
]

export function BannersPage() {
  const { data, setBanners } = useStore()
  const { push } = useToast()
  const [items, setItems] = useState<Banner[]>(() => structuredClone(data.banners))
  const [saved, setSaved] = useState(false)

  function updateItem(index: number, patch: Partial<Banner>) {
    setItems((prev) => {
      const next = [...prev]
      next[index] = { ...next[index], ...patch }
      return next
    })
    setSaved(false)
  }

  function onUpload(index: number, file: File | null) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      push('Please choose an image file', 'error')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      updateItem(index, { imageUrl: String(reader.result || '') })
      push('Image attached — save to apply', 'info')
    }
    reader.readAsDataURL(file)
  }

  function onSave(e: FormEvent) {
    e.preventDefault()
    const missing = items.find((b) => !b.imageUrl.trim())
    if (missing) {
      push('Every banner needs an image', 'error')
      return
    }
    setBanners(items)
    setSaved(true)
    push('Banners saved')
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h1>Banners</h1>
          <p>Carousel slides with images shown at the top of every public page.</p>
        </div>
        <div className="header-actions">
          {saved ? <span className="badge ok">Saved</span> : null}
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setItems((prev) => [
                ...prev,
                {
                  id: uid('bn'),
                  title: 'New Banner',
                  subtitle: 'Subtitle',
                  imageUrl: PRESET_IMAGES[prev.length % PRESET_IMAGES.length],
                  tone: 'slide-a',
                },
              ])
              setSaved(false)
            }}
          >
            + Add slide
          </button>
          <button type="submit" form="banners-form" className="btn">
            Save
          </button>
        </div>
      </header>

      <form id="banners-form" className="stack" onSubmit={onSave}>
        {items.map((item, index) => (
          <section key={item.id} className="admin-card banner-edit-card">
            <div className="banner-preview">
              {item.imageUrl ? (
                <img src={withBase(item.imageUrl)} alt={item.title || `Banner ${index + 1}`} />
              ) : (
                <div className="banner-preview-empty">No image</div>
              )}
            </div>

            <div className="grid-2">
              <label>
                Title
                <input
                  value={item.title}
                  onChange={(e) => updateItem(index, { title: e.target.value })}
                />
              </label>
              <label>
                Subtitle
                <input
                  value={item.subtitle}
                  onChange={(e) => updateItem(index, { subtitle: e.target.value })}
                />
              </label>
              <label className="full">
                Image URL
                <input
                  value={item.imageUrl}
                  onChange={(e) => updateItem(index, { imageUrl: e.target.value })}
                  placeholder="/banners/banner-1.png or https://…"
                  required
                />
              </label>
              <label>
                Upload image
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => onUpload(index, e.target.files?.[0] || null)}
                />
              </label>
              <label>
                Overlay tone
                <select
                  value={item.tone}
                  onChange={(e) =>
                    updateItem(index, { tone: e.target.value as Banner['tone'] })
                  }
                >
                  <option value="slide-a">Green</option>
                  <option value="slide-b">Blue-green</option>
                  <option value="slide-c">Gold</option>
                </select>
              </label>
              <label>
                Preset image
                <select
                  value={PRESET_IMAGES.includes(item.imageUrl) ? item.imageUrl : ''}
                  onChange={(e) => {
                    if (e.target.value) updateItem(index, { imageUrl: e.target.value })
                  }}
                >
                  <option value="">Custom / uploaded</option>
                  <option value="/banners/banner-1.png">Banner 1 — sky flight</option>
                  <option value="/banners/banner-2.png">Banner 2 — morning release</option>
                  <option value="/banners/banner-3.png">Banner 3 — loft dusk</option>
                </select>
              </label>
              <div className="align-end">
                <button
                  type="button"
                  className="link danger"
                  onClick={() => {
                    setItems(items.filter((b) => b.id !== item.id))
                    setSaved(false)
                  }}
                >
                  Remove slide
                </button>
              </div>
            </div>
          </section>
        ))}
      </form>
    </div>
  )
}
