import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import NotFoundPage from '@/pages/not-found/NotFoundPage'
import { Seo } from '@/components/common/Seo'
import { GreenCta } from '@/components/common/GreenCta'
import { articles } from '@/data/journal/articles'


export default function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return <NotFoundPage message="We couldn't find that journal entry." />;
  return (
    <>
      <Seo title={article.title} description={article.excerpt} />
      <section className="article-hero">
        <span className="eyebrow">JOURNAL / {article.category.toUpperCase()}</span>
        <h1>{article.title}</h1>
        <p>
          {article.date} &nbsp;Â·&nbsp; {article.time}
        </p>
        <img src={article.image} alt={`Editorial image for ${article.title}`} />
      </section>
      <article className="article-body">
        <p className="article-deck">{article.excerpt}</p>
        <p>
          A room doesn't ask for a grand gesture. More often, it asks us to pay attention: to where the light lands, what we reach for, and how we
          want to feel when the day begins or ends.
        </p>
        <h2>Begin with the way you live</h2>
        <p>
          Before choosing a finish or moving a wall, notice the small habits that make a home yours. Where does everyone gather? Which corner stays
          quiet? Those observations are often a more useful starting point than a trend or a reference image.
        </p>
        <p>
          From there, layer in materials with character and objects that mean something. Let the room take shape at a human pace. The best spaces are
          not staged; they are ready to be lived in.
        </p>
        <Link to="/journal" className="text-link">
          <ArrowLeft size={15} /> Back to the journal
        </Link>
      </article>
      <GreenCta />
    </>
  );
}


