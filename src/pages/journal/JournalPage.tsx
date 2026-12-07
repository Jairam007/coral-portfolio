import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { GreenCta } from '@/components/common/GreenCta'
import { articles } from '@/data/journal/articles'


export default function JournalPage() {
  const categories = ["All", "Living", "Lighting", "Materials", "Architecture", "Design"];
  const [category, setCategory] = useState("All");
  const visible = category === "All" ? articles : articles.filter((article) => article.category === category);
  return (
    <>
      <Seo title="Journal" description="Notes on interior design, materials, light and the way we live, from Coral Interiors." />
      <PageIntro
        eyebrow="NOTES ON ROOMS & LIVING"
        title={
          <>
            The things we
            <br />
            <em>keep noticing.</em>
          </>
        }
        text="Ideas, materials and details worth spending a little more time with."
      />
      <section className="journal-page">
        <div className="filter-row">
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} className={category === item ? "filter-active" : ""}>
              {item}
            </button>
          ))}
        </div>
        <div className="journal-grid journal-grid-large">
          {visible.map((article, i) => (
            <Link to={`/journal/${article.slug}`} className="article-tile" key={article.slug}>
              <div className="article-image">
                <img src={article.image} alt="" loading="lazy" />
                <span>0{i + 1}</span>
              </div>
              <span className="article-meta">
                {article.category} Â· {article.time}
              </span>
              <h3>{article.title}</h3>
              <p>{article.excerpt}</p>
              <span className="article-date">
                {article.date} <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <GreenCta />
    </>
  );
}

