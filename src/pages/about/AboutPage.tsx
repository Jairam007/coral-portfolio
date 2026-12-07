import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { SectionHeading } from '@/components/common/SectionHeading'
import { GreenCta } from '@/components/common/GreenCta'
import { images } from '@/data/images/images'


export default function AboutPage() {
  const values = [
    ["01", "Timelessness", "Design that feels right today and generous enough to stay right."],
    ["02", "Materiality", "Honest, tactile materials chosen with care for how they age."],
    ["03", "Function", "Beauty made useful, in the small rhythms of daily life."],
    ["04", "Personalisation", "A home that could only belong to the people who live there."],
    ["05", "Craft", "Thoughtful collaboration with local makers and skilled hands."],
    ["06", "Care", "Considered choices that respect resources and last longer."],
  ];
  return (
    <>
      <Seo
        title="About the Studio"
        description="Meet Coral Interiors, an independent Bengaluru studio designing thoughtful, deeply personal spaces."
      />
      <PageIntro
        eyebrow="A STUDIO, A POINT OF VIEW"
        title={
          <>
            Designing with
            <br />
            <em>intention & feeling.</em>
          </>
        }
        text="We make spaces that feel like they belong to the people inside them. It starts with listening."
      />
      <section className="about-feature">
        <img src={images.studio} alt="A considered, sunlit interior at the Coral Interiors studio" />
        <div>
          <span className="eyebrow">OUR STUDIO</span>
          <p>
            Coral Interiors is an independent design studio based in Bengaluru. We create residential and select commercial spaces that hold beauty,
            function and individuality in balance.
          </p>
          <p>From the first sketch to the final object, we believe every decision should have a reason - and room for a little feeling.</p>
        </div>
      </section>
      <section className="values-section">
        <SectionHeading
          eyebrow="WHAT WE COME BACK TO"
          title="A few things matter."
          text="Not rules, exactly. More like the questions we ask ourselves along the way."
        />
        <div className="values-grid">
          {values.map(([num, title, copy]) => (
            <article key={num}>
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="founder-section">
        <img src={images.portrait} alt="Portrait of the founder of Coral Interiors" loading="lazy" />
        <div>
          <span className="eyebrow">A PERSONAL NOTE</span>
          <h2>
            Meet the
            <br />
            <em>founder.</em>
          </h2>
          <p>
            Coral began with a simple belief: home is one of the most personal things we make. Our founder brings an architectural eye, a material-led
            sensibility and a genuine curiosity about how people live to every project.
          </p>
          <span className="founder-signature">Founder, Coral Interiors</span>
        </div>
      </section>
      <GreenCta />
    </>
  );
}

