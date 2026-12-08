import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import type { Project } from '../../types/project.types';
import ProjectStatus from  './ProjectStatus';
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

            {/*Project thumbnail */}
            <div className="project-card-image">
                <img src={project.thumbnail} 
                     alt={`${project.name} preview`}
                     loading="lazy"/>
                     <div className="project-card-overlay">
                        <span>
                            {project.category.replace('-', ' ')}
                        </span>
                        <span>
                            {project.years}
                        </span>
                     </div>
            </div>

            {/*Project information*/}

            <div className="profect-card-content">
                <div className="project-card-meta">
                    <ProjectStatus status={project.status} />
                    {project.features && (
                        <span className="feature-label">
                            Featured
                        </span>
                    )}
                </div>
                <h3>{project.name}</h3>
                <p className="project-tagline">
                    {project.tagline}
                </p>

                {/*Technologies */}
                <ProjectTechnologies technologies={project.technologies}/>

                {/*Action */}
                <div className="project-card-action">
                    <Link to={`/projects/${project.slug}`}
                    className="project-details-link">
                        Explore Project
                        <ArrowUpRight size={16} />
                    </Link>
                    {githubLink && (
                            <a href={githubLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-github-link">
                                <Github size={18} />
                            </a>
                        )}
                </div>
            </div>
        </article>
    );
}

export default ProjectCard