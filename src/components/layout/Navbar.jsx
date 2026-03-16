import { useState, useEffect } from 'react'
import { useScrollSpy } from '../../hooks/useScrollSpy'

const navItems = [
  { id: 'home', label: '首页' },
  { id: 'about', label: '关于我' },
  { id: 'projects', label: '项目作品' },
  { id: 'skills', label: '技能专长' },
  { id: 'contact', label: '联系我' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useScrollSpy(navItems.map(i => i.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-surface/90 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-[70px] flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo('home')}
          className="text-xl font-bold text-gradient hover:opacity-80 transition-opacity"
        >
          过彦宏
        </button>

        {/* 桌面端菜单 */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className={`text-sm font-medium transition-all duration-200 relative pb-1 ${
                  activeId === id
                    ? 'text-gradient'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {label}
                {activeId === id && (
                  <span className="absolute bottom-0 left-0 w-full h-px bg-gradient-pink-green" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* 移动端汉堡菜单 */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="菜单"
        >
          <span className={`block w-6 h-0.5 bg-pink-glow transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-green-glow transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-pink-glow transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* 移动端下拉菜单 */}
      {menuOpen && (
        <div className="md:hidden bg-dark-surface/95 backdrop-blur-xl border-b border-white/5 py-4">
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`block w-full text-center py-3 text-sm font-medium transition-colors ${
                activeId === id ? 'text-gradient' : 'text-gray-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
