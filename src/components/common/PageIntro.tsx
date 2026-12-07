import { type ReactNode } from 'react'

export function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: ReactNode; text?: string }) {
  return <section className="page-intro"><div className="page-intro-copy"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div><span className="intro-index" aria-hidden="true">C / 26</span></section>
}

