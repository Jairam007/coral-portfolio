import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { testimonials } from '@/data/testimonials/testimonials'

export function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];
  return (
    <section className="testimonial-section">
      <div className="testimonial-aside">
        <span className="eyebrow">KIND WORDS, QUIETLY SAID</span>
        <span className="testimonial-count">
          0{active + 1} <i /> 0{testimonials.length}
        </span>
      </div>
      <div className="testimonial-main" aria-live="polite">
        <span className="quote-mark">“</span>
        <blockquote>{current.quote}</blockquote>
        <div className="quote-credit">
          <span>{current.client}</span>
          <span>
            {current.project} · {current.location}
          </span>
        </div>
        <div className="slider-controls">
          <button onClick={() => setActive((active + testimonials.length - 1) % testimonials.length)} aria-label="Previous testimonial">
            <ArrowLeft size={17} />
          </button>
          <button onClick={() => setActive((active + 1) % testimonials.length)} aria-label="Next testimonial">
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
