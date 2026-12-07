import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { GreenCta } from '@/components/common/GreenCta'
import { faqs } from '@/data/faq/faqs'

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <Seo
        title="Frequently Asked Questions"
        description="Answers to common questions about working with Coral Interiors, our process, project scope and locations."
      />
      <PageIntro
        eyebrow="A FEW USEFUL ANSWERS"
        title={
          <>
            Good to know
            <br />
            <em>before we begin.</em>
          </>
        }
        text="Something not covered here? We're always happy to have a conversation."
      />
      <section className="faq-page">
        <div className="faq-side">
          <span className="eyebrow">THE PRACTICAL THINGS</span>
          <p>Every project is different. These are a few questions we hear often.</p>
          <Link className="text-link" to="/contact">
            Ask us something else <ArrowRight size={15} />
          </Link>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article key={question} className="faq-item">
              <button aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
                <span>0{index + 1}</span>
                <strong>{question}</strong>
                <ChevronDown size={17} />
              </button>
              {open === index && <p>{answer}</p>}
            </article>
          ))}
        </div>
      </section>
      <GreenCta />
    </>
  );
}

