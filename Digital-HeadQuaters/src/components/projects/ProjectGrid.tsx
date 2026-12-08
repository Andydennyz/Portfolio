
import type { Project } from '../../types/project.types';

import ProjectCard from './ProjectCard';

interface ProjectGridProps {
    projects: Project[];
}

function ProjectGrid({ projects }: ProjectGridProps) {
    if (projects.length === 0) {
        return (
            <div className="projects-empty">
                <p>No Projects found</p>
            </div>g
        );
    }
    return (
        <div className="project-grid">
            {projects.map((project) => (
                <ProjectCard
                key={project.slug}
                project={project}
                />
            ))}
        </div>
    );
}

export default ProjectGrid
import type { Project } from '../../types/project.types';

import ProjectCard from './ProjectCard';


interface ProjectGridProps {
  projects: Project[];
}


function ProjectGrid({ projects }: ProjectGridProps) {

  if (projects.length === 0) {
    return (
      <div className="projects-empty">
        <p>No projects found.</p>
      </div>
    );
  }

  return (

    <div className="project-grid">

      {projects.map((project) => (

        <ProjectCard
          key={project.slug}
          project={project}
        />

      ))}

    </div>

  );

}

export default ProjectGrid;