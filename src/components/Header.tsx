import { NavLink } from 'react-router-dom'
import { site } from '../data/site'

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/historia', label: 'Historia' },
  { to: '/contacto', label: 'Contacto' },
] as const

type HeaderProps = {
  menuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
}

export function Header({ menuOpen, onToggleMenu, onCloseMenu }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink
          to="/"
          className="brand"
          onClick={onCloseMenu}
          aria-label={site.name}
        >
          <img
            className="brand__logo"
            src={`${site.logo}?v=1`}
            alt={`Logo de ${site.name}`}
          />
        </NavLink>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={onToggleMenu}
        >
          <span className="sr-only">{menuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
          <span className="nav-toggle__bars" data-open={menuOpen} />
        </button>

        <nav id="site-nav" className="site-nav" data-open={menuOpen}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={'end' in link ? link.end : false}
              className={({ isActive }) =>
                isActive ? 'site-nav__link is-active' : 'site-nav__link'
              }
              onClick={onCloseMenu}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
