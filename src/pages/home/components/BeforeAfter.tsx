import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { images } from '@/data/images/images'


export function BeforeAfter() {
  const [value, setValue] = useState(54);
  return (
    <section className="before-after-section">
      <div className="before-after-copy">
        <span className="eyebrow">A SPACE, REIMAGINED</span>
        <h2>
          Room to see
          <br />
          <em>what’s possible.</em>
        </h2>
        <p>A considered renovation honours what works and finds a more beautiful way forward.</p>
        <Link to="/projects" className="text-link">
          Explore transformations <ArrowRight size={15} />
        </Link>
      </div>
      <div className="comparison" style={{ "--split": `${value}%` } as React.CSSProperties}>
        <img className="comparison-after" src={images.after} alt="A warm, finished living space after renovation" loading="lazy" />
        <div className="comparison-before">
          <img src={images.before} alt="The living space before thoughtful renovation" loading="lazy" />
        </div>
        <span className="comparison-tag before-tag">BEFORE</span>
        <span className="comparison-tag after-tag">AFTER</span>
        <input
          aria-label="Drag to compare before and after"
          type="range"
          min="8"
          max="92"
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
        />
        <span className="comparison-handle" style={{ left: `${value}%` }} aria-hidden="true" />
      </div>
    </section>
  );
}
