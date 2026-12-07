import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function GreenCta() {
  return <section className="green-cta"><span className="cta-architecture" aria-hidden="true" /><div><span className="eyebrow">A GOOD PLACE TO BEGIN</span><h2>Have a space<br />in mind?</h2><p>Tell us a little about it. We'll take it from there, together.</p><Link className="button button-light" to="/consultation">Start a conversation <ArrowRight size={17} /></Link></div><span className="cta-side-note">CORAL INTERIORS Â· BENGALURU</span></section>
}

