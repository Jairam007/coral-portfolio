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
  const gallery = [images.studio, images.feature, images.materials];
  return (
    <>
      <Seo title={project.title} description={project.excerpt} />
      <section className="detail-hero">
        <img src={project.image} alt={`${project.title}, ${project.category.toLowerCase()} interiors in ${project.location}`} />
        <div>
          <span className="eyebrow">A CORAL INTERIORS PROJECT Â· {project.year}</span>
          <h1>{project.title}</h1>
          <p>
            {project.location}, India &nbsp;Â·&nbsp; {project.category}
          </p>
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
            {project.excerpt} We worked with the way this family lives, allowing the architecture, light and materials to find a natural rhythm
            together.
          </p>
          <Link to="/contact" className="text-link">
            Discuss a similar project <ArrowRight size={15} />
          </Link>
        </div>
      </section>
      <div className="project-stats">
        {[
          ["LOCATION", `${project.location}, India`],
          ["AREA", project.area],
          ["YEAR", project.year],
          ["TYPE", project.category],
          ["STATUS", "Completed"],
        ].map(([key, value]) => (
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
            We began with what was already there: the way light moves through the rooms, the family's favourite gathering places, and the things they
            wanted to keep close. From that came a gentle palette of tactile finishes, warm timber and thoughtfully useful forms.
          </p>
        </div>
        <img src={gallery[0]} alt="Living room detail from the project" loading="lazy" />
      </section>
      <div className="detail-gallery">
        <img src={gallery[1]} alt="Natural materials and considered furnishings" loading="lazy" />
        <figure>
          <img src={gallery[2]} alt="A close view of the project's material palette" loading="lazy" />
          <figcaption>02 / MATERIAL PALETTE - WOOD, STONE, LINEN</figcaption>
        </figure>
      </div>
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



