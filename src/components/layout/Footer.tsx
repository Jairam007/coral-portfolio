import { useState } from 'react'
import { ArrowRight, ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Wordmark } from './Wordmark'




export function Footer() {
  const [subscribed, setSubscribed] = useState(false)
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><Wordmark light /><p>Spaces with soul.</p><a href="mailto:coralinteriors.co.in@gmail.com">coralinteriors.co.in@gmail.com <ArrowUpRight size={14} /></a></div>
      <div className="footer-column"><span className="footer-label">EXPLORE</span><Link to="/projects">Projects</Link><Link to="/services">Services</Link><Link to="/about">About the studio</Link><Link to="/process">Our process</Link><Link to="/journal">Journal</Link><Link to="/faq">FAQ</Link><Link to="/careers">Careers</Link></div>
      <div className="footer-column"><span className="footer-label">SAY HELLO</span><p>Bengaluru, India<br />Monday - Saturday<br />10:00 am - 6:00 pm</p><span className="footer-phone">+91 70225 72792 <br /> +91 74830 99087</span><a href="https://instagram.com/coralinteriors" target="_blank" rel="noreferrer">Instagram <MoveUpRight size={13} /></a><a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest <MoveUpRight size={13} /></a></div>
      <form className="footer-newsletter" onSubmit={event => { event.preventDefault(); setSubscribed(true) }}>
        <span className="footer-label">A LETTER, NOW AND THEN</span><h3>Notes on design,<br />materials & living.</h3>
        <label className="newsletter-field"><span className="sr-only">Email address</span><input type="email" required placeholder="Your email address" /><button aria-label="Subscribe to newsletter" type="submit"><ArrowRight size={18} /></button></label>
        <p aria-live="polite">{subscribed ? "Thank you. You're on the list." : "A thoughtful note, never noise."}</p>
      </form>
    </div>
    <div className="footer-bottom"><span>© 2026 Coral Interiors. Made with intention.</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><span>BENGALURU · INDIA</span></div></div>
  </footer>
}

