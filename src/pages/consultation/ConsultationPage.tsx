import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { consultationSchema } from './formSchema'
import type { ConsultationValues } from './formSchema'
import { consultationSteps } from './formSchema'
import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { GreenCta } from '@/components/common/GreenCta'


export default function ConsultationPage() {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<ConsultationValues>({ resolver: zodResolver(consultationSchema), mode: "onTouched", defaultValues: { consent: false } });
  const next = async () => {
    if (await trigger(consultationSteps[step])) setStep(Math.min(step + 1, consultationSteps.length - 1));
  };
  const selectOptions: Partial<Record<keyof ConsultationValues, string[]>> = {
    projectType: ["Residential", "Apartment", "Villa", "Commercial", "Hospitality", "Renovation"],
    propertyType: ["Apartment", "Independent home", "Villa", "Commercial space", "Other"],
    area: ["Under 1,000 sq ft", "1,000â€“2,000 sq ft", "2,000â€“3,500 sq ft", "Over 3,500 sq ft"],
    servicesNeeded: ["Full-service design", "Interior architecture", "Renovation", "Styling & art curation", "Material selection", "Still exploring"],
    budget: ["Under â‚¹25L", "â‚¹25L â€“ â‚¹40L", "â‚¹40L â€“ â‚¹75L", "â‚¹75L+", "To be discussed"],
    start: ["As soon as possible", "Within 3 months", "3â€“6 months", "6â€“12 months", "Flexible"],
    style: ["Modern organic", "Quiet minimal", "Contemporary", "Classic", "Still exploring"],
    source: ["Instagram", "Pinterest", "A friend or client", "Search", "Other"],
  };
  const input = (name: keyof ConsultationValues, label: string, type = "text", placeholder = "") => (
    <label className="form-field">
      {label}
      {type === "select" ? (
        <select {...register(name)} defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          {selectOptions[name]?.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input type={type} placeholder={placeholder} {...register(name)} />
      )}
      <span className="field-error">{errors[name]?.message}</span>
    </label>
  );
  return (
    <>
      <Seo title="Request a Consultation" description="Tell us about the space you have in mind and begin a conversation with Coral Interiors." />
      <PageIntro
        eyebrow="LET'S BEGIN WITH A CONVERSATION"
        title={
          <>
            Let's make room
            <br />
            for <em>something good.</em>
          </>
        }
        text="A few details help us come to our first conversation prepared."
      />
      <section className="consultation-page">
        {sent ? (
          <div className="form-success">
            <span className="success-mark">
              <Check size={22} />
            </span>
            <span className="eyebrow">ENQUIRY RECEIVED</span>
            <h2>
              Thank you.
              <br />
              <em>We'd love to hear more.</em>
            </h2>
            <p>We'll be in touch shortly to continue the conversation.</p>
            <Link className="text-link" to="/">
              Back to the home page <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <form className="consultation-form" onSubmit={handleSubmit(() => setSent(true))} noValidate>
            <div className="form-progress">
              <span>YOUR PROJECT ENQUIRY</span>
              <strong>
                0{step + 1} <i /> 0{consultationSteps.length}
              </strong>
            </div>
            <div className="form-progress-bar">
              <i style={{ width: `${((step + 1) / consultationSteps.length) * 100}%` }} />
            </div>
            <fieldset>
              <legend>{["About you", "About your space", "Your style", "Project timeline", "Contact details"][step]}</legend>
              <p>
                {
                  [
                    "A little context before we talk about the space.",
                    "Tell us what you are working with and where you would like help.",
                    "Share what you are drawn to and what matters most.",
                    "A guide, not a commitment. We can discuss the details together.",
                    "We will use these details to continue the conversation.",
                  ][step]
                }
              </p>
              {step === 0 && (
                <div className="form-grid">
                  {input("city", "City")}
                  {input("projectType", "Project type", "select")}
                </div>
              )}
              {step === 1 && (
                <div className="form-grid">
                  {input("propertyType", "Property type", "select")}
                  {input("area", "Approximate area", "select")}
                  {input("servicesNeeded", "Services required", "select")}
                </div>
              )}
              {step === 2 && (
                <div className="form-grid">
                  {input("style", "Style direction", "select")}
                  <label className="form-field form-field-full">
                    Tell us a little about your project
                    <textarea rows={5} placeholder="What would you like this space to feel like?" {...register("description")} />
                    <span className="field-error">{errors.description?.message}</span>
                  </label>
                </div>
              )}
              {step === 3 && (
                <div className="form-grid">
                  {input("budget", "Estimated investment", "select")}
                  {input("start", "Preferred start date", "select")}
                </div>
              )}
              {step === 4 && (
                <div className="form-grid">
                  {input("name", "Your name")}
                  {input("email", "Email address", "email")}
                  {input("phone", "Phone number", "tel")}
                  {input("source", "How did you hear about us?", "select")}
                  <label className="consent-field">
                    <input type="checkbox" {...register("consent")} />
                    <span>I agree to be contacted regarding my project.</span>
                  </label>
                  <span className="field-error consent-error">{errors.consent?.message}</span>
                </div>
              )}
            </fieldset>
            <div className="form-actions">
              {step > 0 ? (
                <button type="button" className="form-back" onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={15} /> Back
                </button>
              ) : (
                <span className="form-privacy">Your details stay with our studio.</span>
              )}
              {step < consultationSteps.length - 1 ? (
                <button className="button button-dark" type="button" onClick={next}>
                  Continue <ArrowRight size={15} />
                </button>
              ) : (
                <button className="button button-dark" type="submit">
                  Send your enquiry <ArrowRight size={15} />
                </button>
              )}
            </div>
          </form>
        )}
      </section>
      <GreenCta />
    </>
  );
}

