import type { ProjectStatus as ProjectStatusType } from '../../types/project.types';

interface ProjectStatusProps {
    status: ProjectStatusType;
}

const statusLabels: Record<ProjectStatusType, string> = {
    live: 'Live',
    'in-development': 'In Development',
    archived: "Archived",
};

function ProjectStatus({ status }: ProjectStatusProps) {
    return (
        <span className={`project-status project-status--${status}`}>
            <span className="status-indicator" />
            {statusLabels[status]}
        </span>
    );
};

export default ProjectStatus