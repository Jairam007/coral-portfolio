import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from './components/Hero'
import { Introduction } from './components/Introduction'
import { BeforeAfter } from './components/BeforeAfter'
import { Seo } from '@/components/common/Seo'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { GreenCta } from '@/components/common/GreenCta'
import { images } from '@/data/images/images'
import { projects } from '@/data/projects/projects'
import { services } from '@/data/services/services'
import { articles } from '@/data/journal/articles'
import { articlePath } from '@/routes/routePaths'

export default function HomePage() {
  return (
    <>
      <Seo
        title="Thoughtful Interior Design in Bengaluru"
        description="Coral Interiors creates calm, deeply personal homes shaped by material, light and everyday living."
      />
      <Hero />
      <Introduction />
      <section className="selected-section">
        <SectionHeading
          eyebrow="A FEW PLACES WE'VE MADE"
          title="Selected spaces"
          text="Homes and rooms shaped by material, light and intention."
          link="View all projects"
        />
        <ProjectGrid items={projects.slice(0, 4)} />
      </section>
      <section className="studio-split">
        <div className="studio-image">
          <img src={images.studio} alt="A quiet interior with natural textures, considered furniture and afternoon light" loading="lazy" />
          <span>THE CORAL POINT OF VIEW / 2026</span>
        </div>
        <div className="studio-copy">
          <span className="eyebrow">A SMALL, CONSIDERED STUDIO</span>
          <h2>
            Thoughtful by nature.
            <br />
            <em>Personal by design.</em>
          </h2>
          <p>
            Coral Interiors is a Bengaluru studio creating homes with a lasting sense of ease. We bring architecture, material and the rhythms of real
            life into one thoughtful conversation.
          </p>
          <Link className="text-link" to="/about">
            A little about us <ArrowRight size={15} />
          </Link>
          <span className="studio-signoff">
            CORAL INTERIORS
            <br />
            BENGALURU, INDIA
          </span>
        </div>
      </section>
      <section className="services-preview">
        <SectionHeading
          eyebrow="HOW WE CAN HELP"
          title="Good work, well considered."
          text="A close collaboration, tailored to your home and what it needs."
          link="Explore our services"
          href="/services"
          light
        />
        <div className="service-preview-list">
          {services.slice(0, 5).map((service, index) => (
            <Link key={service[0]} to="/services" className="service-preview-row">
              <span>0{index + 1}</span>
              <h3>{service[0]}</h3>
              <span>{service[1]}</span>
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </div>
      </section>
      <section className="philosophy-band">
        <span className="eyebrow">FIVE THINGS WE RETURN TO</span>
        <div>
          {[
            ["LIGHT", "The first material of a room."],
            ["MATERIAL", "Texture makes a place memorable."],
            ["FORM", "A little balance brings calm."],
            ["FUNCTION", "A beautiful room works beautifully."],
            ["FEELING", "The space should feel like yours."],
          ].map(([title, note]) => (
            <div key={title}>
              <span>{title}</span>
              <p>{note}</p>
            </div>
          ))}
        </div>
      </section>
      {/* <section className="full-image-break">
        <img src={images.feature} alt="Sunlight tracing the textures of a thoughtfully designed home" loading="lazy" />
        <div>
          <span className="eyebrow">THE OLIVE RESIDENCE Â· BENGALURU</span>
          <p>
            Let the light
            <br />
            do some of the work.
          </p>
          <Link to="/projects/olive-residence">
            View this home <ArrowUpRight size={15} />
          </Link>
        </div>
      </section> */}
      {/* <section className="process-preview">
        <div>
          <span className="eyebrow">THE WAY WE WORK</span>
          <h2>
            From first idea
            <br />
            to <em>final detail.</em>
          </h2>
          <p>Good work comes from listening closely, making with care, and sharing the decisions along the way.</p>
          <Link className="text-link" to="/process">
            A look at our process <ArrowRight size={15} />
          </Link>
        </div>
        <ol>
          {["Discovery", "Concept", "Design development", "Documentation", "Execution", "Styling", "Reveal"].map((item, i) => (
            <li key={item}>
              <span>0{i + 1}</span>
              <strong>{item}</strong>
              <i />
            </li>
          ))}
        </ol>
      </section> */}
      {/* <MaterialsBoard /> */}
      {/* <Testimonials /> */}
      <BeforeAfter />
      {/* <section className="interactive-section">
        <div className="interactive-title">
          <span className="eyebrow">MAKE SOMETHING YOURS</span>
          <h2>
            Design starts
            <br />
            with a <em>feeling.</em>
          </h2>
          <p>A small way to find your direction.</p>
          <div className="interactive-tabs">
            <a href="#build-your-mood">01 / MOODBOARD</a>
            <a href="#find-your-style">02 / STYLE QUIZ</a>
          </div>
        </div>
        <div className="interactive-content">
          <div id="build-your-mood">
            <Moodboard />
          </div>
          <div id="find-your-style" className="quiz-wrap">
            <div className="quiz-heading">
              <span className="eyebrow">FIVE QUICK QUESTIONS</span>
              <h3>Find your design style.</h3>
            </div>
            <StyleQuiz />
          </div>
        </div>
      </section> */}
      <section className="journal-preview">
        <SectionHeading
          eyebrow="NOTES FROM THE STUDIO"
          title="The journal"
          text="Ideas, details and things we keep thinking about."
          link="Read the journal"
          href="/journal"
        />
        <div className="journal-grid">
          {articles.slice(0, 3).map((article, i) => (
            <Link to={articlePath(article.slug)} className="article-tile" key={article.slug}>
              <div className="article-image">
                <img src={article.image} alt="" loading="lazy" />
                <span>0{i + 1}</span>
              </div>
              <span className="article-meta">
                {article.category} Â· {article.time}
              </span>
              <h3>{article.title}</h3>
              <span className="article-date">{article.date}</span>
            </Link>
          ))}
        </div>
      </section>
      {/* <section className="social-section">
        <div>
          <span className="eyebrow">A FEW THINGS FROM THE STUDIO</span>
          <h2>
            Follow along,
            <br />
            <em>now and then.</em>
          </h2>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-link">
            @coralinteriors <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="social-grid">
          {images.social.map((image, index) => (
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              key={image}
              aria-label={`View Coral Interiors studio photograph ${index + 1}`}
            >
              <img src={image} alt="A detail from the Coral Interiors studio and project work" loading="lazy" />
            </a>
          ))}
        </div>
      </section> */}
      <GreenCta />
    </>
  );
}

