import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { images } from '@/data/images/images'



export function Hero() {
  return (
    <section className="home-hero">
      <img
        className="hero-image"
        src={images.hero}
        alt="Sunlit contemporary home with natural materials and a calm, layered palette"
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="hero-copy">
        <span className="hero-kicker">BENGALURU · INTERIOR DESIGN STUDIO · EST. 2026</span>
        <h1>
          Spaces designed
          <br />
          to feel like <em>home.</em>
        </h1>
        <p>Thoughtful interiors, shaped around the people who live in them.</p>
        <div className="hero-actions">
          <Link to="/projects" className="button button-light">
            Explore our work <ArrowRight size={16} />
          </Link>
          <Link to="/consultation" className="hero-inline-link">
            Begin a project <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <span className="hero-side-label">RESIDENTIAL · INTERIOR ARCHITECTURE</span>
      <a className="scroll-cue" href="#introduction">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} />
      </a>
      <span className="hero-coordinate">12°58' N &nbsp; 77°35' E</span>
    </section>
  );
}
