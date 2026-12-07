import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/common/Seo'

export default function NotFoundPage({ message = "Looks like this room doesn't exist." }: { message?: string }) {
  return (
    <section className="not-found">
      <Seo title="Page Not Found" description="The page you're looking for could not be found." />
      <span className="eyebrow">A WRONG TURN, PERHAPS?</span>
      <h1>404</h1>
      <h2>{message}</h2>
      <p>Let's find our way back to somewhere familiar.</p>
      <Link className="button button-dark" to="/">
        Return home <ArrowRight size={15} />
      </Link>
    </section>
  );
}


