import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects } from '@/data/projects/projects'
import { projectPath } from '@/routes/routePaths'

export function ProjectTile({ project, index = 0 }: { project: typeof projects[number]; index?: number }) {
  return <motion.article className={`project-tile project-tile-${index % 3}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.65, delay: (index % 2) * 0.09 }}>
    <Link to={projectPath(project.slug)} className="project-image-link" aria-label={`View ${project.title}`}>
      <img src={project.image} alt={project.status === 'Concept' ? `Illustrative image for ${project.title}` : project.gallery?.[0].alt ?? `${project.title}, an interior project in ${project.location}`} loading="lazy" />
      <span className="project-number">0{index + 1} <i /> {project.status === 'Concept' ? 'SAMPLE CONCEPT' : project.category.toUpperCase()}</span><span className="project-arrow"><ArrowUpRight size={20} /></span>
    </Link>
    <div className="project-caption"><div><h3><Link to={projectPath(project.slug)}>{project.title}</Link></h3><span>{project.status === 'Concept' ? 'Illustrative image · Details coming soon' : [project.location, project.year].filter(Boolean).join(' · ') || project.category}</span></div><span>{project.category}</span></div>
  </motion.article>
}

