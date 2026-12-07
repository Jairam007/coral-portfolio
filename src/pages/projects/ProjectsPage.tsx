import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Seo } from '@/components/common/Seo'
import { PageIntro } from '@/components/common/PageIntro'
import { ProjectTile } from '@/components/projects/ProjectTile'
import { GreenCta } from '@/components/common/GreenCta'
import { projects } from '@/data/projects/projects'

export default function ProjectsPage() {
  const [category, setCategory] = useState("All");
  const filters = ["All", "Residential", "Apartments", "Villas", "Commercial", "Hospitality", "Renovation"];
  const categoryKey = category === "Apartments" ? "Apartment" : category === "Villas" ? "Villa" : category;
  const filtered = category === "All" ? projects : projects.filter((project) => project.category === categoryKey);
  return (
    <>
      <Seo title="Projects" description="Explore selected residential and hospitality interiors by Coral Interiors." />
      <PageIntro
        eyebrow="A COLLECTION OF CONSIDERED SPACES"
        title={
          <>
            Rooms for real
            <br />
            <em>life.</em>
          </>
        }
        text="Every project starts with a conversation. These are a few of the spaces that followed."
      />
      <section className="projects-page">
        <div className="filter-row" aria-label="Filter projects">
          {filters.map((filter) => {
            const key = filter === "Apartments" ? "Apartment" : filter === "Villas" ? "Villa" : filter;
            const count = filter === "All" ? projects.length : projects.filter((project) => project.category === key).length;
            return (
              <button
                key={filter}
                className={category === filter ? "filter-active" : ""}
                aria-pressed={category === filter}
                onClick={() => setCategory(filter)}
              >
                {filter}
                <span>{count.toString().padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>
        {filtered.length ? (
          <motion.div layout className="project-grid">
            {filtered.map((project, index) => (
              <ProjectTile key={project.slug} project={project} index={index} />
            ))}
          </motion.div>
        ) : (
          <div className="empty-state">
            <span className="eyebrow">A SPACE STILL TAKING SHAPE</span>
            <h2>Nothing here just yet.</h2>
            <p>We're adding to this collection thoughtfully. Tell us what you're imagining in the meantime.</p>
            <Link to="/consultation" className="text-link">
              Start a conversation <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </section>
      <GreenCta />
    </>
  );
}


