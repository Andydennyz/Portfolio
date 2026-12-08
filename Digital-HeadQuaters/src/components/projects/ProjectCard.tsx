import { Link } from 'react-router-dom';

import { ArrowUpRight } from 'lucide-react';

import { FaGithub as Github } from 'react-icons/fa'

import type { Project } from '../../types/project.types';

import ProjectStatus from './ProjectStatus';

import ProjectTechnologies from './ProjectTechnologies';


interface ProjectCardProps {
  project: Project;
}


function ProjectCard({ project }: ProjectCardProps) {

  const githubLink = project.links.find(
    (link) => link.type === 'github'
  );

  return (

    <article className="project-card">

      {/* Project Thumbnail */}

      <div className="project-card-image">

        <img
          src={project.thumbnail}
          alt={`${project.name} preview`}
          loading="lazy"
        />

        <div className="project-card-overlay">

          <span>
            {project.category.replace('-', ' ')}
          </span>

          <span>
            {project.years}
          </span>

        </div>

      </div>


      {/* Project Information */}

      <div className="project-card-content">

        <div className="project-card-meta">

          <ProjectStatus status={project.status} />

          {project.features && (
            <span className="featured-label">
              Featured
            </span>
          )}

        </div>


        <h3>{project.name}</h3>

        <p className="project-tagline">
          {project.tagline}
        </p>

        <p className="project-description">
          {project.description}
        </p>


        {/* Technologies */}

        <ProjectTechnologies
          technologies={project.technologies}
        />


        {/* Actions */}

        <div className="project-card-actions">

          <Link
            to={`/projects/${project.slug}`}
            className="project-details-link"
          >

            Explore Project

            <ArrowUpRight size={16} />

          </Link>


          {githubLink && (

            <a
              href={githubLink.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} on GitHub`}
              className="project-github-link"
            >

              <Github size={18} />

            </a>

          )}

        </div>

      </div>

    </article>

  );
}

export default ProjectCard;