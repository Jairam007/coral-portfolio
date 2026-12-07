import { type ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'

export function SiteFrame({ children }: { children: ReactNode }) {
  return <><Header /><main>{children}</main><Footer /><a className="whatsapp-float" href="https://wa.me/?text=Hello%20Coral%20Interiors" aria-label="Start a WhatsApp conversation with Coral Interiors" target="_blank" rel="noreferrer"><span className="whatsapp-dot" />Let's talk</a></>
}

