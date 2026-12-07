import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Introduction() {
  return (
    <section className="intro-section" id="introduction">
      <div className="intro-rule" />
      <span className="eyebrow">A THOUGHTFUL KIND OF HOME</span>
      <div className="intro-columns">
        <h2>
          Good spaces are not simply seen.
          <br />
          <em>They are lived in.</em>
        </h2>
        <div>
          <p>
            We believe the most memorable interiors are the ones that feel inevitable: considered, personal, and quietly in tune with everyday life.
          </p>
          <Link className="text-link" to="/about">
            Discover Coral Interiors <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <span className="intro-annotation">01 / A NOTE ON HOW WE SEE</span>
    </section>
  );
}
