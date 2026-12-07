import { ProjectTile } from './ProjectTile'
import { projects } from '@/data/projects/projects'

export function ProjectGrid({ items = projects }: { items?: typeof projects }) {
  return <div className="project-grid">{items.map((project, index) => <ProjectTile key={project.slug} project={project} index={index} />)}</div>
}

