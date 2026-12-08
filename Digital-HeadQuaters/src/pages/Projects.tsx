import { projects } from '../data/projects';

import ProjectGrid from '../components/projects/ProjectGrid';

function Projects() {

    return (
        <section className="project-page">
            <div className="projects-header">
                <span>SELECT WORK / 2024 - 2026</span>

                <h1>
                    Projects & <span>Experiences.</span>
                </h1>

                <p> A collection of software. application, infrasctructure
                    and technical experiments
                    I've Developed.
                </p>
            </div>

            <div className="project-section">
                <ProjectGrid projects={projects} />
            </div>
        </section>
    );
}

export default Projects;