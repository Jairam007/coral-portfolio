import { ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import NotFoundPage from '@/pages/not-found/NotFoundPage'
import { Seo } from '@/components/common/Seo'
import { images } from '@/data/images/images'
import { projects } from '@/data/projects/projects'


export default function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((project) => project.slug === slug);
  const project = projects[projectIndex];
  if (!project) return <NotFoundPage message="We couldn't find that project." />;
  const next = projects[(projectIndex + 1) % projects.length];
  if (project.status === 'Concept') return (
    <>
      <Seo title={project.title} description={project.excerpt} />
      <section className="detail-hero">
        <img src={project.image} alt={`Illustrative image for ${project.title}`} />
        <div>
          <span className="eyebrow">SAMPLE CONCEPT · {project.category.toUpperCase()}</span>
          <h1>{project.title}</h1>
          <p>Illustrative image · Project details coming soon</p>
        </div>
      </section>
      <section className="project-overview">
        <div>
          <span className="eyebrow">A SPACE TO IMAGINE</span>
          <h2>Designed around <em>your story.</em></h2>
        </div>
        <div>
          <p>{project.excerpt}</p>
          <Link to="/contact" className="text-link">Discuss your project <ArrowRight size={15} /></Link>
        </div>
      </section>
    </>
  );
  const gallery = project.gallery?.slice(1) ?? [
    { src: images.studio, alt: "Living room detail from the project" },
    { src: images.feature, alt: "Natural materials and considered furnishings" },
    { src: images.materials, alt: "A close view of the project's material palette" },
  ];
  const galleryPairs = Array.from({ length: Math.ceil((gallery.length - 1) / 2) }, (_, index) => gallery.slice(1 + index * 2, 3 + index * 2));
  return (
    <>
      <Seo title={project.title} description={project.excerpt} />
      <section className="detail-hero">
        <img src={project.image} alt={project.gallery?.[0].alt ?? `${project.title}, ${project.category.toLowerCase()} interiors in ${project.location}`} />
        <div>
          <span className="eyebrow">A CORAL INTERIORS PROJECT {project.year && `· ${project.year}`}</span>
          <h1>{project.title}</h1>
          <p>{project.location ? `${project.location}, India · ` : ""}{project.category}</p>
        </div>
      </section>
      <section className="project-overview">
        <div>
          <span className="eyebrow">THE IDEA, IN BRIEF</span>
          <h2>
            A home that
            <br />
            feels <em>like itself.</em>
          </h2>
        </div>
        <div>
          <p>
            {project.excerpt} {project.gallery
              ? "Layered lighting and carefully placed cabinetry give the bedrooms and living spaces a calm, cohesive feel."
              : "We worked with the way this family lives, allowing the architecture, light and materials to find a natural rhythm together."}
          </p>
          <Link to="/contact" className="text-link">
            Discuss a similar project <ArrowRight size={15} />
          </Link>
        </div>
      </section>
      <div className="project-stats">
        {[
          project.location && ["LOCATION", `${project.location}, India`],
          project.area && ["AREA", project.area],
          project.year && ["YEAR", project.year],
          ["TYPE", project.category],
          !project.gallery && ["STATUS", "Completed"],
        ].filter((entry): entry is string[] => Boolean(entry)).map(([key, value]) => (
          <div key={key}>
            <span>{key}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <section className="project-story">
        <div className="story-copy">
          <span className="eyebrow">01 / THE CONCEPT</span>
          <h2>
            Quiet layers.
            <br />
            <em>Everyday ease.</em>
          </h2>
          <p>
            {project.gallery
              ? "Soft upholstery, warm timber, sculptural wall details and integrated lighting bring comfort and character to each room. Built-in storage keeps the spaces practical without interrupting the quiet palette."
              : "We began with what was already there: the way light moves through the rooms, the family's favourite gathering places, and the things they wanted to keep close. From that came a gentle palette of tactile finishes, warm timber and thoughtfully useful forms."}
          </p>
        </div>
        <img src={gallery[0].src} alt={gallery[0].alt} loading="lazy" />
      </section>
      {galleryPairs.map((pair, index) => (
        <div className="detail-gallery" key={pair[0].src}>
          <img src={pair[0].src} alt={pair[0].alt} loading="lazy" />
          {pair[1] && <figure>
            <img src={pair[1].src} alt={pair[1].alt} loading="lazy" />
            <figcaption>{String(index + 2).padStart(2, '0')} / {project.gallery ? "RESIDENTIAL INTERIORS" : "MATERIAL PALETTE - WOOD, STONE, LINEN"}</figcaption>
          </figure>}
        </div>
      ))}
      <section className="detail-end">
        <span className="eyebrow">CONTINUE WANDERING</span>
        <Link to={`/projects/${next.slug}`}>
          Next project <span>{next.title}</span>
          <ArrowRight size={20} />
        </Link>
      </section>
    </>
  );
}



