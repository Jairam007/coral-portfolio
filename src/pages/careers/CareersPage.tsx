import { ArrowUpRight } from 'lucide-react'
import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { GreenCta } from '@/components/common/GreenCta'

export default function CareersPage() {
  return (
    <>
      <Seo
        title="Careers"
        description="Work with Coral Interiors. Our small Bengaluru studio welcomes thoughtful people who care deeply about design and craft."
      />
      <PageIntro
        eyebrow="WORK WITH US"
        title={
          <>
            Good work takes
            <br />
            <em>good people.</em>
          </>
        }
        text="We're a close-knit studio with a soft spot for thoughtful questions, careful work and a healthy curiosity."
      />
      <section className="careers-body">
        <span className="eyebrow">A NOTE ON OPENINGS</span>
        <h2>We don't have a formal role open today.</h2>
        <p>
          But we're always glad to meet people who care about interiors, material, drawing and making. If that sounds like you, send a short
          introduction and a link to your work.
        </p>
        <a className="button button-dark" href="mailto:careers@coralinteriors.in">
          Write to the studio <ArrowUpRight size={15} />
        </a>
      </section>
      <GreenCta />
    </>
  );
}

