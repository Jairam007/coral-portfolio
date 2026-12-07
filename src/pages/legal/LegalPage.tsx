import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { GreenCta } from '@/components/common/GreenCta'


export default function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const privacy = type === "privacy";
  return (
    <>
      <Seo
        title={privacy ? "Privacy Policy" : "Terms & Conditions"}
        description={`${privacy ? "How Coral Interiors handles information shared through this website." : "Website terms for Coral Interiors."} Last updated October 2026.`}
      />
      <PageIntro
        eyebrow="THE DETAILS"
        title={
          privacy ? (
            <>
              Privacy,
              <br />
              <em>with care.</em>
            </>
          ) : (
            <>
              A few clear
              <br />
              <em>ground rules.</em>
            </>
          )
        }
        text="Last updated: October 2026"
      />
      <article className="legal-page">
        {privacy ? (
          <>
            <h2>Information you share</h2>
            <p>
              When you send a consultation or contact form, we use the information you provide to respond to your enquiry and discuss a potential
              project. We do not sell personal information.
            </p>
            <h2>How we use this website</h2>
            <p>
              Basic technical information may be processed by our hosting provider to operate and secure this site. Newsletter sign-ups are used only
              to send the occasional studio note; you can unsubscribe at any time.
            </p>
            <h2>Your choices</h2>
            <p>
              You may ask us to access, correct or remove information you have shared by writing to{" "}
              <a href="mailto:coralinteriors.co.in@gmail.com">coralinteriors.co.in@gmail.com</a>.
            </p>
            <h2>Updates</h2>
            <p>This notice may be updated as our practices or legal requirements change. The date above indicates the latest revision.</p>
          </>
        ) : (
          <>
            <h2>Using this website</h2>
            <p>
              This website is provided to share information about Coral Interiors and our work. Content is illustrative, may change, and does not
              constitute a project proposal or offer.
            </p>
            <h2>Images and content</h2>
            <p>
              Text, design and original content on this site belong to Coral Interiors or their respective contributors. Please contact us before
              reproducing or using them.
            </p>
            <h2>Project information</h2>
            <p>
              Project details are presented as editorial examples. Scope, cost, schedules and outcomes are specific to each commission and are agreed
              in writing.
            </p>
            <h2>Contact</h2>
            <p>
              Questions about these terms may be sent to <a href="mailto:coralinteriors.co.in@gmail.com">coralinteriors.co.in@gmail.com</a>.
            </p>
          </>
        )}
      </article>
      <GreenCta />
    </>
  );
}


