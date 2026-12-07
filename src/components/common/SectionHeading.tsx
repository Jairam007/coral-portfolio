import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'


export function SectionHeading({ eyebrow, title, text, link, href = '/projects', light = false }: { eyebrow: string; title: string; text?: string; link?: string; href?: string; light?: boolean }) {
  return <div className={`section-heading${light ? ' section-heading-light' : ''}`}><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>{link && <Link className="text-link" to={href}>{link}<ArrowRight size={16} /></Link>}</div>
}

