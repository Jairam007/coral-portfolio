import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUp } from '@/constants/animations'
import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { GreenCta } from '@/components/common/GreenCta'


export default function ProcessPage() {
  const steps = [
    ["Discovery", "We start by listening: to your routines, priorities, budget, hopes and the home you want to come back to."],
    ["Concept", "A shared visual direction takes shape through spatial ideas, references and a considered palette."],
    ["Design development", "Layouts, joinery, materials, lighting and furniture are refined into a design that works in detail."],
    ["Documentation", "Clear drawings and specifications give the people building your space a dependable guide."],
    ["Execution", "We stay close to the work, coordinating with contractors, vendors and craftspeople."],
    ["Styling", "Furniture, art and those final, personal details find their place."],
    ["Reveal", "The space is ready to become part of your everyday life."],
  ];
  return (
    <>
      <Seo title="Our Design Process" description="A collaborative, thoughtful interior design process from discovery to final reveal." />
      <PageIntro
        eyebrow="A SHARED JOURNEY"
        title={
          <>
            From first idea
            <br />
            to <em>final detail.</em>
          </>
        }
        text="Good work takes time, trust and a clear idea of what comes next."
      />
      <section className="process-page">
        <div className="process-page-aside">
          <span className="eyebrow">SEVEN THOUGHTFUL STEPS</span>
          <p>
            The process is structured, but never one-size-fits-all. We shape it around the project and keep you close to every meaningful decision.
          </p>
          <Link to="/consultation" className="text-link">
            Start a conversation <ArrowRight size={15} />
          </Link>
        </div>
        <ol>
          {steps.map(([title, description], i) => (
            <motion.li key={title} {...fadeUp}>
              <span className="process-step-num">0{i + 1}</span>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
              <i aria-hidden="true" />
            </motion.li>
          ))}
        </ol>
      </section>
      <section className="process-note">
        <span className="eyebrow">AT EVERY STAGE</span>
        <p>
          Clear communication. Thoughtful choices.
          <br />
          <em>No decisions made without you.</em>
        </p>
      </section>
      <GreenCta />
    </>
  );
}


