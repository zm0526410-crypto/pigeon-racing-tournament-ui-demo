import { useEffect, useState } from 'react'
import { Outlet, useLocation, useParams } from 'react-router-dom'
import { Carousel, Topbar } from './Carousel'
import { Sidebar } from './Sidebar'
import { useStore } from '../store/StoreContext'

export function PublicLayout() {
  const { data } = useStore()
  const { id } = useParams()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [online, setOnline] = useState(data.settings.onlineBase)

  useEffect(() => {
    setOnline(data.settings.onlineBase)
  }, [data.settings.onlineBase])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOnline(data.settings.onlineBase + Math.floor(Math.random() * 5))
    }, 8000)
    return () => window.clearInterval(timer)
  }, [data.settings.onlineBase])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  const activeTournament = id
    ? data.tournaments.find((t) => t.slug === id || t.id === id)
    : data.tournaments.find((t) => t.id === data.homeTournamentId)

  return (
    <div className="site">
      <Topbar
        online={online}
        menuOpen={menuOpen}
        onMenu={() => setMenuOpen((o) => !o)}
      />
      <Carousel />
      <div className="layout layout-drawer">
        <Sidebar
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          activeId={activeTournament?.id}
        />
        {menuOpen ? (
          <button
            type="button"
            className="backdrop"
            aria-label="Close clubs menu"
            onClick={() => setMenuOpen(false)}
          />
        ) : null}
        <main className="content">
          <p className="luck-message" dir="rtl">
            {data.settings.luckMessage}
          </p>
          <Outlet />
          <footer className="site-footer">
            <p>
              Developed by: <strong>{data.settings.developerCredit}</strong>
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}
