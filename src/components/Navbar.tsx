
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Sun, Moon, Download } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Credentials', path: '/credentials' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'text-[var(--accent)]'
        : 'text-[var(--text-secondary)] hover:text-[var(--interactive)]'
    }`

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[var(--border-color)] bg-[var(--navbar-bg)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6">

        <NavLink
          to="/"
          aria-label="Koushani - Home"
          className="flex shrink-0 items-center"
        >
          <img
            src="/logo.webp"
            alt="K logo"
            className="h-11 w-11 object-contain"
          />
        </NavLink>

        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={linkStyle}
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-3 left-0 h-[2px] w-full bg-[var(--accent)]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">

          <a
            href="/Koushani-Halder-Resume.pdf"
            download="Koushani_Halder_Resume.pdf"
            className="hidden items-center gap-2 border border-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white md:inline-flex"
          >
            Download Resume
            <Download size={15} />
          </a>

          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="rounded-full border border-[var(--border-color)] p-2 text-[var(--accent)] transition-all duration-300 hover:border-[var(--interactive)] hover:text-[var(--interactive)]"
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="text-[var(--text-primary)] md:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>
      </nav>

      {open && (
        <div className="flex flex-col border-t border-[var(--border-color)] bg-[var(--bg-secondary)] px-6 py-4 md:hidden">
          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setOpen(false)}
              className={`${linkStyle} border-b border-[var(--border-color)] py-3`}
            >
              {link.name}
            </NavLink>
          ))}

          <a
            href="/Koushani-Halder-Resume.pdf"
            download="Koushani_Halder_Resume.pdf"
            className="mt-4 inline-flex items-center justify-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white"
          >
            Download Resume
            <Download size={16} />
          </a>
        </div>
      )}
    </header>
  )
}
