import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import { withBase } from '../utils/base'

export function Carousel() {
  const { data } = useStore()
  const slides = data.banners
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    if (slides.length === 0) return
    const id = window.setInterval(() => {
      setSlide((s) => (s + 1) % slides.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [slides.length])

  if (slides.length === 0) return null

  return (
    <section className="carousel" aria-label="Featured slides">
      {slides.map((item, index) => (
        <div
          key={item.id}
          className={`slide ${item.tone} ${index === slide ? 'active' : ''}`}
          style={
            item.imageUrl
              ? {
                  backgroundImage: `linear-gradient(120deg, rgba(8, 24, 14, 0.55), rgba(8, 24, 14, 0.35)), url(${withBase(item.imageUrl)})`,
                }
              : undefined
          }
        >
          <div className="slide-copy">
            <p className="slide-kicker">Slide {index + 1}</p>
            <h1>{item.title}</h1>
            <p>{item.subtitle}</p>
          </div>
        </div>
      ))}
      <button
        type="button"
        className="carousel-nav prev"
        onClick={() => setSlide((s) => (s - 1 + slides.length) % slides.length)}
      >
        Previous
      </button>
      <button
        type="button"
        className="carousel-nav next"
        onClick={() => setSlide((s) => (s + 1) % slides.length)}
      >
        Next
      </button>
      <div className="carousel-dots">
        {slides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={index === slide ? 'dot active' : 'dot'}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setSlide(index)}
          />
        ))}
      </div>
    </section>
  )
}

export function Topbar({
  online,
  menuOpen,
  onMenu,
}: {
  online: number
  menuOpen: boolean
  onMenu: () => void
}) {
  const { data } = useStore()
  return (
    <header className="topbar">
      <button
        type="button"
        className={`menu-btn ${menuOpen ? 'open' : ''}`}
        aria-label={menuOpen ? 'Hide clubs' : 'Show clubs'}
        aria-expanded={menuOpen}
        onClick={onMenu}
      >
        <span className="menu-btn-icon" aria-hidden="true">
          {menuOpen ? '✕' : '☰'}
        </span>
        <span className="menu-btn-label">Clubs</span>
      </button>
      <Link className="brand" to="/">
        {data.settings.siteName}
      </Link>
      <span className="online-pill">Online: {online}</span>
      <Link className="admin-link" to="/weather">
        Weather
      </Link>
      <Link className="admin-link" to="/admin">
        Admin
      </Link>
    </header>
  )
}
