import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation } from '@/data/navigation/navigationItems'
import { Wordmark } from './Wordmark'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])
  return <><header className={`site-header${scrolled || location.pathname !== '/' ? ' is-scrolled' : ''}${open ? ' menu-is-open' : ''}`}>
    <div className="header-inner">
      <Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, href]) => <NavLink key={href} to={href} end={href === '/'} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}
      </nav>
      <Link className="header-cta" to="/consultation">Book a consultation <ArrowUpRight size={14} /></Link>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-site-menu" onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
    <div id="mobile-site-menu" className={`mobile-menu${open ? ' mobile-menu-open' : ''}`} aria-hidden={!open}>
      <div className="mobile-menu-inner">
        <nav aria-label="Mobile navigation">{navigation.map(([label, href], index) => <NavLink key={href} to={href} end={href === '/'} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight size={18} /></NavLink>)}</nav>
        <Link className="button button-outline mobile-menu-button" to="/consultation" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Book a consultation <ArrowRight size={16} /></Link>
        <p className="mobile-menu-social">BENGALURU, INDIA <span>Instagram&nbsp;&nbsp; Pinterest</span></p>
      </div>
    </div>
  </>
}

