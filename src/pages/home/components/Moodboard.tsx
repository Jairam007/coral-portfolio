import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Moodboard() {
  const [selections, setSelections] = useState({ colour: "Sage", style: "Organic", material: "Oak" });
  const options = {
    colour: ["Sage", "Terracotta", "Cream", "Walnut", "Charcoal"],
    style: ["Modern", "Minimal", "Organic", "Contemporary", "Classic"],
    material: ["Wood", "Stone", "Linen", "Marble", "Brass"],
  };
  const swatches: Record<string, string> = { Sage: "#7d8b73", Terracotta: "#b9684d", Cream: "#f4f0e7", Walnut: "#654838", Charcoal: "#252a26" };
  return (
    <section className="moodboard-section">
      <div className="moodboard-heading">
        <span className="eyebrow">A LITTLE CREATIVE EXERCISE</span>
        <h2>
          Build your
          <br />
          <em>mood.</em>
        </h2>
        <p>Pick a feeling. See where it takes you.</p>
      </div>
      <div className="moodboard-tool">
        <div className="mood-options">
          {(Object.keys(options) as Array<keyof typeof options>).map((key) => (
            <div className="mood-option" key={key}>
              <span className="eyebrow">{key === "colour" ? "01 / COLOUR" : key === "style" ? "02 / FEELING" : "03 / MATERIAL"}</span>
              <div>
                {options[key].map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelections({ ...selections, [key]: option })}
                    className={selections[key] === option ? "chosen" : ""}
                  >
                    {key === "colour" && <i style={{ backgroundColor: swatches[option] }} />}
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mood-preview" style={{ backgroundColor: swatches[selections.colour] }}>
          <span>YOUR BEGINNING</span>
          <h3>
            {selections.style}
            <br />
            in {selections.material.toLowerCase()}.
          </h3>
          <Link to="/consultation">
            Take it further <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
