import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { images } from '@/data/images/images'
import { materials } from '@/data/materials/materials'

export function MaterialsBoard() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="materials-section">
      <div className="materials-copy">
        <span className="eyebrow">A STUDY IN TOUCH</span>
        <h2>
          Good design
          <br />
          begins <em>in the hand.</em>
        </h2>
        <p>Materials bring their own memory into a room. We choose them for the way they look, feel and grow with you.</p>
        <div className="material-list" role="tablist" aria-label="Explore materials">
          {materials.map((material, index) => (
            <button
              role="tab"
              aria-selected={selected === index}
              className={selected === index ? "material-tab selected" : "material-tab"}
              key={material.name}
              onClick={() => setSelected(index)}
            >
              <span style={{ backgroundColor: material.tone }} />
              {material.name}
              <ArrowUpRight size={13} />
            </button>
          ))}
        </div>
        <div className="material-note" aria-live="polite">
          <span>{materials[selected].name.toUpperCase()} / MATERIAL NOTE</span>
          <p>{materials[selected].note}</p>
        </div>
      </div>
      <div className="material-board">
        <img src={images.materials} alt="Tactile natural textures and warm neutral materials arranged in a calm interior" loading="lazy" />
        <div className="material-chip" style={{ backgroundColor: materials[selected].tone }}>
          <span>SELECTED MATERIAL</span>
          <strong>{materials[selected].name}</strong>
        </div>
        <span className="material-index">01—06 / CORAL MATERIAL LIBRARY</span>
      </div>
    </section>
  );
}
