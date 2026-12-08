interface ProjectTechnologiesProp {
    technologies:string[];
    limit?: number;
}

function ProjectTechnologies({
    technologies,
    limit = 4
}: ProjectTechnologiesProp) {
    const visibleTechnologies = technologies.slice(0, limit);

    const remainingTechnologies = technologies.length -visibleTechnologies.length;

    return (
        <div className="project-technologies">
            {visibleTechnologies.map((technology) => (

                <span key={technology} className="technology-tag">
                    {technology}
                </span>
            ))}

            {remainingTechnologies > 0 && (

                <span className="technology-more">
                    +-{remainingTechnologies}
                </span>
            )}
        </div>
    );
}

export default ProjectTechnologies;