import { useState } from 'react'
import { ArrowRight, ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { GreenCta } from '@/components/common/GreenCta'

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <Seo
        title="Contact Coral Interiors"
        description="Contact Coral Interiors in Bengaluru to talk about a home, a renovation or a space you're imagining."
      />
      <PageIntro
        eyebrow="WE'RE EASY TO FIND"
        title={
          <>
            Let's talk about
            <br />
            <em>your space.</em>
          </>
        }
        text="A home, a renovation, a first question. There's no wrong place to begin."
      />
      <section className="contact-page">
        <div className="contact-details">
          <span className="eyebrow">CORAL INTERIORS</span>
          <h2>
            Interior design
            <br />& architecture studio
          </h2>
          <p>Bengaluru, India</p>
          <a href="mailto:coralinteriors.co.in@gmail.com">
            coralinteriors.co.in@gmail.com <ArrowUpRight size={14} />
          </a>
          <p>+91 70225 72792 <br /> +91 74830 99087</p>
          <div className="contact-hours">
            <span>MONDAY - SATURDAY</span>
            <span>10:00 AM - 6:00 PM</span>
          </div>
          <div className="contact-social">
            <a href="https://instagram.com/coralinteriors" target="_blank" rel="noreferrer">
              Instagram <MoveUpRight size={13} />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer">
              Pinterest <MoveUpRight size={13} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn <MoveUpRight size={13} />
            </a>
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <span className="eyebrow">A NOTE TO THE STUDIO</span>
          <h2>{sent ? "Thank you for writing." : "What's on your mind?"}</h2>
          {!sent && (
            <>
              <label className="form-field">
                Your name
                <input required placeholder="Name" />
              </label>
              <label className="form-field">
                Email address
                <input required type="email" placeholder="you@example.com" />
              </label>
              <label className="form-field">
                A little about it
                <textarea required rows={4} placeholder="Tell us about your space or questionâ€¦" />
              </label>
              <button className="button button-dark" type="submit">
                Send your note <ArrowRight size={15} />
              </button>
            </>
          )}
        </form>
      </section>
      <div className="map-placeholder">
        <span className="map-grid" />
        <span className="map-pin">C</span>
        <div>
          <span className="eyebrow">A STUDIO IN BENGALURU</span>
          <p>12Â°58' N &nbsp; 77Â°35' E</p>
        </div>
        <span className="map-caption">BENGALURU Â· KARNATAKA Â· INDIA</span>
      </div>
      <GreenCta />
    </>
  );
}

