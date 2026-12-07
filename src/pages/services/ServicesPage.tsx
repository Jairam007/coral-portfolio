import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { GreenCta } from '@/components/common/GreenCta'
import { services } from '@/data/services/services'

export default function ServicesPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <Seo
        title="Interior Design Services"
        description="Full-service interior design, interior architecture, renovations, material selection and styling in Bengaluru and across India."
      />
      <PageIntro
        eyebrow="THOUGHTFUL FROM THE FIRST LINE"
        title={
          <>
            Good work,
            <br />
            <em>well considered.</em>
          </>
        }
        text="The right support for your space, brought together around how you want to live."
      />
      <section className="services-page">
        <div className="services-intro-line">
          <span>OUR SERVICES</span>
          <span>01 - 10</span>
        </div>
        {services.map(([title, description], index) => (
          <article className={`service-accordion${open === index ? " service-open" : ""}`} key={title}>
            <button aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <h2>{title}</h2>
              <ChevronDown size={19} />
            </button>
            {open === index && (
              <div className="service-detail">
                <p>{description} We shape each engagement to suit your space, priorities and the level of support that feels right.</p>
                <Link to="/consultation" className="text-link">
                  Explore this service <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </article>
        ))}
      </section>
      <GreenCta />
    </>
  );
}


